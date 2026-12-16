(function(){
  var f=self.fetch.bind(self);
  self.fetch=function(u,o){
    var s=String(u&&u.url||u).replace(/([^:])\/\/+/g,'$1/');
    if(/eng\.traineddata(\.gz)?$/.test(s)){
      return f(s.replace(/eng\.traineddata(\.gz)?$/,'eng.traineddata.b64.txt')).then(function(r){return r.text()}).then(function(t){
        var b=atob(t.trim()),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);
        return new Response(a,{status:200});
      });
    }
    return f(u,o);
  };
  importScripts('worker.min.js');
})();
