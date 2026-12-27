// 总机服务开屏去广告：http-request 阶段直接伪造空广告响应，请求不出网。
// 原接口返回 {success:true,data:[{picFileId:...}],...}，这里保持结构一致、data 置空。
$done({response:{status:200,headers:{"Content-Type":"application/json; charset=utf-8"},body:"{\"success\":true,\"data\":[],\"errorCode\":\"00000\",\"errorMessage\":\"ok\",\"errorDetail\":null,\"showType\":0}"}});
