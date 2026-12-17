#include <hermes/hermes.h>
#include <jsi/jsi.h>
#include <fstream>
#include <sstream>
#include <iostream>
using namespace facebook;
static std::string slurp(const char*p){std::ifstream f(p,std::ios::binary);std::stringstream s;s<<f.rdbuf();return s.str();}
struct Buf:jsi::Buffer{std::string d;Buf(std::string x):d(std::move(x)){}size_t size()const override{return d.size();}const uint8_t*data()const override{return (const uint8_t*)d.data();}};
#ifdef __EMSCRIPTEN__
#include <emscripten.h>
static std::unique_ptr<facebook::jsi::Runtime> g_rt;
EM_JS(char*, sk_call_js, (const char* s), { var r = Module.skCall(UTF8ToString(s)); return stringToNewUTF8(r); });
EM_JS(int, sk_bin_js, (const uint8_t* p, int n), { return Module.skBin(HEAPU8.slice(p,p+n)); });
static void g_extra(){ auto&r=*g_rt;
  r.global().setProperty(r,"__skcall",jsi::Function::createFromHostFunction(r,jsi::PropNameID::forAscii(r,"__skcall"),1,[](jsi::Runtime&r,const jsi::Value&,const jsi::Value*a,size_t n)->jsi::Value{
    std::string in=a[0].getString(r).utf8(r); char*o=sk_call_js(in.c_str()); std::string out(o); free(o); return jsi::String::createFromUtf8(r,out);}));
  r.global().setProperty(r,"__skbin",jsi::Function::createFromHostFunction(r,jsi::PropNameID::forAscii(r,"__skbin"),3,[](jsi::Runtime&r,const jsi::Value&,const jsi::Value*a,size_t n)->jsi::Value{
    auto ab=a[0].getObject(r).getArrayBuffer(r); size_t off=(size_t)a[1].getNumber(), len=(size_t)a[2].getNumber();
    return jsi::Value(sk_bin_js(ab.data(r)+off,(int)len));}));
}
static void g_setup(){ auto&r=*g_rt;
  r.global().setProperty(r,"print",jsi::Function::createFromHostFunction(r,jsi::PropNameID::forAscii(r,"print"),1,[](jsi::Runtime&r,const jsi::Value&,const jsi::Value*a,size_t n)->jsi::Value{for(size_t i=0;i<n;i++){std::cout<<(i?" ":"")<<(a[i].isString()?a[i].getString(r).utf8(r):a[i].isUndefined()?"undefined":a[i].isNumber()?std::to_string(a[i].getNumber()):a[i].isBool()?(a[i].getBool()?"true":"false"):"?");}std::cout<<std::endl;return jsi::Value::undefined();}));
  r.global().setProperty(r,"__drain",jsi::Function::createFromHostFunction(r,jsi::PropNameID::forAscii(r,"__drain"),0,[](jsi::Runtime&r,const jsi::Value&,const jsi::Value*,size_t)->jsi::Value{r.drainMicrotasks();return jsi::Value::undefined();}));
}
extern "C" {
EMSCRIPTEN_KEEPALIVE int rn_init(const char*pre,const char*bundle){
  try{ g_rt=facebook::hermes::makeHermesRuntime(); g_setup(); g_extra(); auto&r=*g_rt;
    r.evaluateJavaScript(std::make_shared<Buf>(slurp(pre)),pre);
    r.evaluateJavaScript(std::make_shared<Buf>(slurp(bundle)),bundle); r.drainMicrotasks(); return 0;
  }catch(jsi::JSError&e){std::cout<<"JSERROR: "<<e.getMessage()<<"\n"<<e.getStack()<<std::endl;return 1;}
  catch(std::exception&e){std::cout<<"EXC: "<<e.what()<<std::endl;return 1;}}
EMSCRIPTEN_KEEPALIVE int rn_run(const char*path){
  try{ auto&r=*g_rt; r.evaluateJavaScript(std::make_shared<Buf>(slurp(path)),path); r.drainMicrotasks(); return 0;
  }catch(jsi::JSError&e){std::cout<<"JSERROR: "<<e.getMessage()<<"\n"<<e.getStack()<<std::endl;return 1;}
  catch(std::exception&e){std::cout<<"EXC: "<<e.what()<<std::endl;return 1;}}
}
#endif
int main(int argc,char**argv){
  if(argc<3){std::cerr<<"usage: rnhost prelude.js bundle.hbc [post.js]\n";return 2;}
  auto rt=facebook::hermes::makeHermesRuntime();
  auto&r=*rt;
  r.global().setProperty(r,"print",jsi::Function::createFromHostFunction(r,jsi::PropNameID::forAscii(r,"print"),1,[](jsi::Runtime&r,const jsi::Value&,const jsi::Value*a,size_t n)->jsi::Value{for(size_t i=0;i<n;i++){std::cout<<(i?" ":"")<<(a[i].isString()?a[i].getString(r).utf8(r):a[i].isUndefined()?"undefined":a[i].isNumber()?std::to_string(a[i].getNumber()):a[i].isBool()?(a[i].getBool()?"true":"false"):"?");}std::cout<<std::endl;return jsi::Value::undefined();}));
  r.global().setProperty(r,"__drain",jsi::Function::createFromHostFunction(r,jsi::PropNameID::forAscii(r,"__drain"),0,[](jsi::Runtime&r,const jsi::Value&,const jsi::Value*,size_t)->jsi::Value{r.drainMicrotasks();return jsi::Value::undefined();}));
  try{
    r.evaluateJavaScript(std::make_shared<Buf>(slurp(argv[1])),argv[1]);
    r.evaluateJavaScript(std::make_shared<Buf>(slurp(argv[2])),argv[2]);
    for(int i=0;i<2000;i++){ r.drainMicrotasks(); auto t=r.global().getProperty(r,"__tick"); if(t.isObject()&&t.getObject(r).isFunction(r)){auto v=t.getObject(r).getFunction(r).call(r); if(v.isBool()&&!v.getBool())break;} else break; }
    if(argc>3){r.evaluateJavaScript(std::make_shared<Buf>(slurp(argv[3])),argv[3]);r.drainMicrotasks();}
  }catch(jsi::JSError&e){std::cout<<"JSERROR: "<<e.getMessage()<<"\n"<<e.getStack()<<std::endl;return 1;}
  catch(std::exception&e){std::cout<<"EXC: "<<e.what()<<std::endl;return 1;}
  return 0;}
