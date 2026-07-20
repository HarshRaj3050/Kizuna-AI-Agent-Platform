import proxy from 'express-http-proxy'

export const proxWithHeader = (serviceUrl) =>{
    return proxy(serviceUrl, {
        proxyReqOptDecorator: (proxyReqOpts, srcReq)=>{
            if(srcReq) {
                proxyReqOpts.headers["x-user-id"] = srcReq.user.userId
            }
            return proxyReqOpts
        }
    })
}