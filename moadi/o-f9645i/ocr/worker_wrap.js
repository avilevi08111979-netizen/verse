/* the reader's worker, with its Hebrew and English served from this page's own files */
importScripts('lang_heb.js','lang_eng.js');
(function(){
  var f0=self.fetch;
  self.fetch=function(u){
    var m=String(u&&u.url||u).match(/(heb|eng)\.traineddata(\.gz)?$/);
    if(m){ var b=atob(self['TD_'+m[1]]), a=new Uint8Array(b.length); for(var i=0;i<b.length;i++) a[i]=b.charCodeAt(i);
      return Promise.resolve(new Response(a,{status:200})); }
    return f0.apply(self,arguments);
  };
})();
importScripts('worker.min.js');
