// Offline diffuse occlusion for the fixed parts of the Anqing architecture.
// Input is one freshly decoded, quantized glTF primitive. The result is an
// ambient attenuation at each vertex, independent of the sun and point lights.
// Local units in metres. The only IO is a binary stdin/stdout pipe.
#include <algorithm>
#include <array>
#include <atomic>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <limits>
#include <thread>
#include <vector>
using std::min;using std::max;using std::vector;
struct V {
 float x=0,y=0,z=0;
 float operator[](unsigned i)const{return i==0?x:i==1?y:z;}
 V operator+(V b)const{return{x+b.x,y+b.y,z+b.z};}
 V operator-(V b)const{return{x-b.x,y-b.y,z-b.z};}
 V operator*(float a)const{return{x*a,y*a,z*a};}
};
static inline V cross(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline float length(V a){return std::sqrt(dot(a,a));}
static inline V unit(V a){return a*(1.f/max(length(a),1.e-8f));}
static constexpr float farAway=1.e7f;
struct Box {
 V lo={farAway,farAway,farAway},hi={-farAway,-farAway,-farAway};
 void add(V p){
  lo={min(lo.x,p.x),min(lo.y,p.y),min(lo.z,p.z)};
  hi={max(hi.x,p.x),max(hi.y,p.y),max(hi.z,p.z)};
 }
 void add(const Box& b){add(b.lo);add(b.hi);}
 float size()const{V d=hi-lo;return d.x*d.y+d.y*d.z+d.x*d.z;}
};
struct Tri {V v,e,f,c;Box box;};
struct Node {Box box;int first=0,last=0,left=-1,right=-1;};
struct Bin{Box b;int count=0;};
struct World{
 vector<Tri> a;vector<Node> nodes;
 int divide(int l,int r,int depth=0){
  int id=nodes.size();nodes.push_back({});
  Box box,cent;
  for(int i=l;i<r;i++){box.add(a[i].box);cent.add(a[i].c);}
  Node n{box,l,r,-1,-1};
  if(r-l>7&&depth<56){
   const int N=10;int axis=-1,k=0;
   float best=(r-l-.72f)*box.size();
   for(int j=0;j<3;++j){
    float zero=cent.lo[j],width=cent.hi[j]-zero;
    if(width<.001f)continue;
    float scale=(N-.0004f)/width;
    Bin bins[N];
    for(int i=l;i<r;i++){
     auto& bin=bins[std::clamp(int((a[i].c[j]-zero)*scale),0,N-1)];
     bin.b.add(a[i].box);bin.count++;
    }
    Bin prefix,suffix;float costs[N]={};
    for(int i=0;i<N-1;i++){
     if(bins[i].count){prefix.count+=bins[i].count;prefix.b.add(bins[i].b);}
     costs[i]=prefix.count?prefix.b.size()*prefix.count:farAway*1000;
    }
    for(int i=N-1;i>0;i--){
     if(bins[i].count){suffix.count+=bins[i].count;suffix.b.add(bins[i].b);}
     if(!suffix.count)continue;
     float val=costs[i-1]+suffix.b.size()*suffix.count;
     if(val<best){axis=j;k=i;best=val;}
    }
   }
   if(axis>=0){
    float cut=cent.lo[axis]+(cent.hi[axis]-cent.lo[axis])*(float(k)/(N-.0004f));
    auto mid=std::partition(a.begin()+l,a.begin()+r,[&](const Tri& t){return t.c[axis]<cut;});
    int m=int(mid-a.begin());
    if(m>l&&m<r){n.left=divide(l,m,depth+1);n.right=divide(m,r,depth+1);}
   }
  }
  nodes[id]=n;
  return id;
 }
 static inline float hitBox(const Box& b,V p,V v,float upto){
  float a=(b.lo.x-p.x)*v.x,c=(b.hi.x-p.x)*v.x;
  float d=(b.lo.y-p.y)*v.y,e=(b.hi.y-p.y)*v.y;
  float f=(b.lo.z-p.z)*v.z,g=(b.hi.z-p.z)*v.z;
  float near=max(.005f,max(max(min(a,c),min(d,e)),min(f,g)));
  float far=min(upto,min(min(max(a,c),max(d,e)),max(f,g)));
  return near<=far+.00001f?near:farAway;
 }
 float trace(V p,V dir,V inv,float limit)const{
  int st[64],top=0;float near[64];int q=0;float t=limit;
  for(;;){
   const Node& n=nodes[q];
   if(n.left>=0){
    int l=n.left,r=n.right;
    float a=hitBox(nodes[l].box,p,inv,t),b=hitBox(nodes[r].box,p,inv,t);
    if(b<a){std::swap(l,r);std::swap(a,b);}
    if(b<t){st[top]=r;near[top++]=b;}
    if(a<t){q=l;continue;}
   }else{
    for(int j=n.first;j<n.last;++j){
     const Tri& tri=a[j];V h=cross(dir,tri.f);
     float det=dot(h,tri.e);
     if(std::abs(det)<1.e-8f)continue;
     V s=p-tri.v;
     float u=dot(s,h)/det;
     if(u<0||u>1)continue;
     V v=cross(s,tri.e);float y=dot(dir,v)/det;
     if(y<0||u+y>1)continue;
     float k=dot(tri.f,v)/det;
     if(k>.006f&&k<t)t=k;
    }
    if(t<.013f)return t;
   }
   do{if(!top)return t;--top;}while(near[top]>=t);
   q=st[top];
  }
 }
};
struct Vertex{int16_t x,y,z,pad;int8_t nx,ny,nz,p;uint8_t r,g,b,c;uint16_t u,v,m,n;};
static_assert(sizeof(Vertex)==24);
template<class T>void take(T* p,size_t len){if(fread(p,sizeof(T),len,stdin)!=len)std::exit(3);}
struct Station{V d,inv;float weight;};
int main(){
 uint32_t n,m,steps;float s;
 take(&n,1);take(&m,1);take(&steps,1);take(&s,1);
 if(!n||n>5000000||!m||m%3||m>12000000||steps<8||steps>512||!(s>.00009&&s<=2))return 4;
 vector<Vertex> vertices(n);take(vertices.data(),n);vector<uint32_t> indices(m);take(indices.data(),m);
 vector<V> pos(n),guide(n),nor(n);
 vector<int> counts(n);
 for(uint32_t j=0;j<n;j++){
  auto v=vertices[j];pos[j]={v.x*s,v.y*s,v.z*s};nor[j]=unit({float(v.nx),float(v.ny),float(v.nz)});
 }
 World w;w.a.reserve(m/3);
 for(unsigned i=0;i<m;i+=3){
  unsigned a=indices[i],b=indices[i+1],c=indices[i+2];
  if(a>=n||b>=n||c>=n)return 5;
  Tri t;t.v=pos[a];t.e=pos[b]-t.v;t.f=pos[c]-t.v;
  if(length(cross(t.e,t.f))<1.e-9f)continue;
  t.c=(pos[a]+pos[b]+pos[c])*(1.f/3);t.box.add(pos[a]);t.box.add(pos[b]);t.box.add(pos[c]);
  w.a.push_back(t);
  for(unsigned k:{a,b,c}){counts[k]++;guide[k]=guide[k]+t.c;}
 }
 if(w.a.empty())return 6;
 w.nodes.reserve(m/3);w.divide(0,int(w.a.size()));
 // Same quasi-uniform incident directions for every point. This keeps
 // adjacent ribs, arches and stone courses free from uncorrelated noise.
 vector<Station> rays;
 const float range=14.5f;
 for(unsigned j=0;j<steps;++j){
  float phi=j*2.39996323f+.73f,h=1-2*(j+.5f)/steps,r=std::sqrt(1-h*h);
  // Compute trig in double before rounding to float. Avoid differences in
  // platform float math at the boundaries of the occlusion quantizer.
  V d{float(std::cos(double(phi)))*r,h,float(std::sin(double(phi)))*r};
  V inv{1/d.x,1/d.y,1/d.z};
  rays.push_back({d,inv,.28f+.72f*std::clamp(.56f+1.48f*h,0.f,1.f)});
 }
 vector<uint8_t> out(n);
 std::atomic<uint32_t> next{0};
 auto job=[&](){
  for(;;){
   unsigned start=next.fetch_add(128);if(start>=n)return;
   for(unsigned i=start;i<min(start+128,n);i++){
    if(!counts[i])continue;
    V normal=nor[i],offset=guide[i]*(1.f/counts[i])-pos[i];
    float l=length(offset);
    // Avoid measuring the interior of the solid at shared corners.
    V p=pos[i]+normal*max(.017f,s*2.2f)+offset*min(.39f,.183f/max(l,1.e-6f));
    float total=0,dark=0;
    for(auto ray:rays){
     float c=dot(normal,ray.d);
     if(c<=.012f)continue;
     float weight=c*ray.weight;
     total+=weight;
     float t=w.trace(p,ray.d,ray.inv,range);
     if(t<range)dark+=weight*((1.f-t/range)/(.99f+.172f*t));
    }
    float ao=std::clamp(dark/max(.001f,total),0.f,1.f);
    out[i]=uint8_t(std::round(255*ao));
   }
  }
 };
 std::thread t1(job),t2(job);job();t1.join();t2.join();
 return fwrite(out.data(),1,n,stdout)==n?0:7;
}
