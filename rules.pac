function FindProxyForURL(url, host) {
    // ========== 手机代理的IP和端口（手机热点重连后若变化，需同步修改这里） ==========
    // HTTP代理写 PROXY，SOCKS5代理写 SOCKS5
    const PROXY_ADDR = "PROXY 10.129.90.67:7890";
    // ==============================================================================

    // 1. 内网/保留地址 强制直连
    if (isPlainHostName(host) ||
        isInNet(host, "127.0.0.0", "255.0.0.0") ||
        isInNet(host, "10.0.0.0", "255.0.0.0") ||
        isInNet(host, "172.16.0.0", "255.240.0.0") ||
        isInNet(host, "192.168.0.0", "255.255.0.0") ||
        isInNet(host, "100.64.0.0", "255.192.0.0")) {
        return "DIRECT";
    }

    // 2. .cn 后缀域名 直连
    if (shExpMatch(host, "*.cn")) {
        return "DIRECT";
    }

    // 3. 国内域名关键词匹配
    const cnKeywords = ["alicdn", "alipay", "taobao", "baidu", "officecdn"];
    for (let kw of cnKeywords) {
        if (host.indexOf(kw) !== -1) {
            return "DIRECT";
        }
    }

    // 4. 国内主流域名后缀 直连
    const directDomains = [
        ".126.com", ".126.net", ".127.net", ".163.com", ".360buyimg.com",
        ".36kr.com", ".acfun.tv", ".air-matters.com", ".aixifan.com",
        ".amap.com", ".autonavi.com", ".bdimg.com", ".bdstatic.com",
        ".bilibili.com", ".bilivideo.com", ".caiyunapp.com", ".clouddn.com",
        ".cnbeta.com", ".cnbetacdn.com", ".cootekservice.com", ".csdn.net",
        ".ctrip.com", ".dgtle.com", ".dianping.com", ".douban.com",
        ".doubanio.com", ".duokan.com", ".easou.com", ".ele.me",
        ".feng.com", ".fir.im", ".frdic.com", ".g-cores.com", ".godic.net",
        ".gtimg.com", ".hongxiu.com", ".hxcdn.net", ".iciba.com",
        ".ifeng.com", ".ifengimg.com", ".ipip.net", ".iqiyi.com",
        ".jd.com", ".jianshu.com", ".knewone.com", ".le.com", ".lecloud.com",
        ".lemicp.com", ".licdn.com", ".luoo.net", ".meituan.com",
        ".meituan.net", ".mi.com", ".miaopai.com", ".microsoft.com",
        ".microsoftonline.com", ".miui.com", ".miwifi.com", ".mob.com",
        ".netease.com", ".office.com", ".office365.com", ".oschina.net",
        ".ppsimg.com", ".pstatp.com", ".qcloud.com", ".qdaily.com",
        ".qdmm.com", ".qhimg.com", ".qhres.com", ".qidian.com",
        ".qihucdn.com", ".qiniu.com", ".qiniucdn.com", ".qiyipic.com",
        ".qq.com", ".qqurl.com", ".ruguoapp.com", ".segmentfault.com",
        ".sinaapp.com", ".smzdm.com", ".snapdrop.net", ".sogou.com",
        ".sogoucdn.com", ".sohu.com", ".soku.com", ".speedtest.net",
        ".sspai.com", ".suning.com", ".taobao.com", ".tencent.com",
        ".tenpay.com", ".tianyancha.com", ".tmall.com", ".tudou.com",
        ".umetrip.com", ".upaiyun.com", ".upyun.com", ".veryzhun.com",
        ".weather.com", ".weibo.com", ".xiami.com", ".xiami.net",
        ".xiaomicp.com", ".ximalaya.com", ".xmcdn.com", ".xunlei.com",
        ".yhd.com", ".yihaodianimg.com", ".yinxiang.com", ".ykimg.com",
        ".youdao.com", ".youku.com", ".zealer.com", ".zhihu.com",
        ".zhimg.com", ".zimuzu.tv", ".zoho.com", ".apple.com",
        ".icloud.com", ".me.com", ".aaplimg.com", ".cdn-apple.com",
        ".douyin.com", ".douyinpic.com", ".douyinvod.com", ".douyincdn.com",
        ".amemv.com", ".snssdk.com", ".toutiao.com", ".ixigua.com",
        ".bytegoofy.com", ".bytedance.com", ".byteimg.com", ".bytecdn.cn",
        ".huoshan.com", ".volcvideo.com", ".volces.com", ".zijieapi.com"
    ];

    for (let domain of directDomains) {
        if (dnsDomainIs(host, domain)) {
            return "DIRECT";
        }
    }

    // 5. 其余所有地址 走代理
    return PROXY_ADDR;
}
