function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, u, i = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { i = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: i = !1 }; }, e: function e(r) { a = !0, u = r; }, f: function f() { try { i || null == _n.return || _n.return(); } finally { if (a) throw u; } } }; }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
/**
 * mihomo配置覆写脚本（全量版）
 * 作者：AIsouler
 * 源仓库：https://github.com/AIsouler/MyClash
 * 脚本链接：https://raw.githubusercontent.com/AIsouler/MyClash/main/Script/mihomoScript.js
 * 友情推荐，非常好用、省电且内存占用低的代理软件：https://github.com/appshubcc/Bettbox
 *
 * --- FlClash 适配版（由 Muse 改编，原作者 AIsouler）---
 * 适配 Flutter FlClash + Concord 核心（iOS 17.6.1）：
 * 1) 全脚本转 ES5：这台手机的 JavaScriptCore 报 const 错，
 *    const/let/箭头函数/模板字符串/展开语法/可选链已全部转译；
 * 2) 去掉 tun 覆写（stack: 'mips' 在 mihomo/Concord 里都不合法；TUN 由 App 接管）；
 * 3) 去掉 Bettbox 专属字段 path-in-bundle 与 external-ui 下载；
 * 4) 支持 proxy-providers：没有内联节点时改走 provider 模式（use + filter），订阅节点不会丢；
 * 5) 不碰 sniffer（v0.1.40 的嗅探修复由 App 保障，override-destination 保持 true）。
 * 选项（ruleOptionsEnable 等）与原脚本完全一致；应用后会替换当前配置的全部策略组与规则，
 * 建议先在复制的测试配置上试。
 */

// --- 静态配置区域 ---

// 适配 Bettbox 自定义配置参数
var Compatible_With_Bettbox = {
  ruleOptionsEnable: true
};

/**
 * 自定义配置选项
 * true = 启用
 * false = 禁用
 */
var ruleOptionsEnable = {
  // 基础策略组
  手动选择: true,
  // 是否启用手动选择策略组
  自动选择: true,
  // 是否启用自动选择策略组
  负载均衡: true,
  // 是否启用负载均衡策略组

  // 以下为分流策略配置
  FCM: true,
  // GoogleFCM服务
  YouTube: true,
  // YouTube视频平台
  Google: true,
  // Google服务
  AI: true,
  // 国外AI服务
  GitHub: true,
  // GitHub代码托管平台
  Microsoft: true,
  // Microsoft服务
  Apple: true,
  // Apple服务
  Telegram: true,
  // Telegram通讯软件
  Steam: true,
  // Steam游戏平台
  TikTok: true,
  // TikTok视频平台
  Twitter: true,
  // Twitter社交平台
  Reddit: true,
  // Reddit论坛
  Meta: true,
  // Meta服务
  Line: true,
  // Line通讯软件
  Netflix: true,
  // Netflix视频平台
  Emby: true,
  // Emby媒体服务
  PikPak: true,
  // PikPak网盘服务
  Spotify: true,
  // Spotify音乐服务
  Crypto: true,
  // 加密货币相关服务
  PayPal: true,
  // PayPal支付服务
  Patreon: true,
  // Patreon创作者赞助平台
  EHentai: true,
  // E-Hentai网站
  AdBlock: true,
  // 广告拦截

  // 国内常用软件（自建规则集，走直连；每个应用单独成组，显示在代理页面上）
  企业微信: true,
  // 企业微信
  快手: true,
  // 快手
  哔哩哔哩: true,
  // 哔哩哔哩
  微信: true,
  // 微信
  百度: true,
  // 百度
  淘宝: true,
  // 淘宝
  京东: true,
  // 京东
  饿了么: true,
  // 饿了么
  滴滴: true,
  // 滴滴
  支付宝: true,
  // 支付宝
  '12306': true,
  // 12306
  网易云音乐: true,
  // 网易云音乐
  抖音: true,
  // 抖音
  小红书: true,
  // 小红书
  微博: true,
  // 微博
  知乎: true,
  // 知乎
  拼多多: true,
  // 拼多多
  美团: true,
  // 美团
  QQ音乐: true,
  // QQ音乐

  // 地区策略组
  香港: true,
  // 香港地区策略组
  日本: true,
  // 日本地区策略组
  美国: true,
  // 美国地区策略组
  新加坡: true,
  // 新加坡地区策略组
  台湾: true,
  // 台湾地区策略组
  韩国: false,
  // 韩国地区策略组

  // 以下为非分流策略配置
  极简国内外分流模式: false,
  // 是否启用极简国内外分流模式
  生成地区自动选择组: true,
  // 是否生成地区自动选择策略组
  隐藏地区手动选择组: false,
  // 是否隐藏地区手动选择策略组
  生成高低倍率组: true,
  // 是否生成低倍率/高倍率策略组
  生成家宽节点组: true,
  // 是否生成家宽（住宅/原生 IP）节点策略组
  分流组添加所有节点: false,
  // 是否为分流策略组添加所有节点
  过滤低倍率节点: false,
  // 是否过滤低倍率节点
  过滤高倍率节点: false,
  // 是否过滤高倍率节点
  过滤非地区节点: true,
  // 是否过滤非地区节点
  屏蔽代理QUIC流量: false,
  // 是否屏蔽非国内目标的 QUIC 流量
  代理IPV4优先: false,
  // 是否将订阅节点统一为 IPv4 优先（与“代理IPV6优先”同时开启时不生效）
  代理IPV6优先: false,
  // 是否将订阅节点统一为 IPv6 优先（与“代理IPV4优先”同时开启时不生效）
  链式代理: false // 是否启用链式代理（自定义节点作为落地节点，经“链式中转”策略组中转）
};

// 定义前置规则
var prefixRules = [
// 私有网络直连
'RULE-SET,private,DIRECT', 'RULE-SET,private_ip,DIRECT,no-resolve',
// 国内直连
'RULE-SET,geolocation-cn,直连', 'RULE-SET,games_cn,直连',
// 已包含 steam 下载域名
'RULE-SET,games_download_cn,直连', 'RULE-SET,synology,直连', 'RULE-SET,nvidia_cn,直连', 'RULE-SET,apple_cn,直连', 'RULE-SET,microsoft_cn,直连', 'DOMAIN,fsend.cn,直连', 'DOMAIN,international-gfe.download.nvidia.com,直连', 'DOMAIN-SUFFIX,ctaiot.com,直连'];

// 此处添加自定义节点，填入下方[]内（可选，留空则不生成“自建节点”策略组）
// 自定义节点不参与节点过滤与 hosts 改写；与订阅节点（标准化后）重名时自动添加“自建-”前缀
// 示例：
// const customizeProxies = [
//   {
//     name: '自建-日本-01',
//     type: 'vmess',
//     server: '5.6.7.8',
//     port: 443,
//     uuid: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
//     alterId: 0,
//     cipher: 'auto',
//     tls: true,
//     servername: 'example.com',
//     network: 'ws',
//     'ws-opts': {
//       path: '/path',
//       headers: { Host: 'example.com' },
//     },
//   },
// ];
var customizeProxies = [];

// 链式代理启用时，自定义节点的 dialer-proxy 引用目标
var dialerProxyName = '链式中转';

// 定义全局排除节点的正则表达式，用于排除非地区节点
var excludeFilter = /\u7FA4|\u8FD4\u5229|\u5FAA\u73AF|\u5B98\u7F51|\u5BA2\u670D|\u7F51\u7AD9|\u7F51\u5740|\u83B7\u53D6|\u8BA2\u9605|\u6D41\u91CF|\u5230\u671F|\u673A\u573A|\u4E0B\u6B21|\u7248\u672C|\u5B98\u5740|\u5907\u7528|\u8FC7\u671F|\u5DF2\u7528|\u8054\u7CFB|\u90AE\u7BB1|\u5DE5\u5355|\u8D29\u5356|\u901A\u77E5|\u5012\u5356|\u9632\u6B62|\u5730\u5740|\u9891\u9053|\u7535\u62A5|\u65E0\u6CD5|\u8BF4\u660E|\u63D0\u793A|\u8BBF\u95EE|\u652F\u6301|\u6559\u7A0B|\u5173\u6CE8|\u66F4\u65B0|\u4F5C\u8005|\u52A0\u5165|\u8D85\u65F6|\u6536\u85CF|\u4F18\u60E0|\u798F\u5229|\u9080\u8BF7|\u597D\u53CB|\u5931\u8054|\u9009\u62E9|\u5269\u4F59|\u516C\u76CA|\u53D1\u5E03|DIZTNA|\u901A\u8DEF|\u767B\u5F55|\u7981\u6B62|\u5B9A\u65F6|\u6E20\u9053|\u7262\u8BB0|\u6C38\u4E45|\u4F59\u989D|\u9601\u4E0B|\u672C\u7AD9|\u5237\u65B0|\u5BFC\u822A|\u5EFA\u8BAE|\u91CD\u7F6E|\u4EE5\u4E0B|\u8FC7\u6EE4|\u26A0\uFE0F|@|t\.me\/\+|\bexpire\b|\bhttp[s\u017F]?:\/\/|\.com|\btraffic\b/i;

// --- FlClash 适配：provider 模式状态 ---
// 输入配置没有内联 proxies、只有 proxy-providers 时，不抛错，改走 provider 模式：
// 叶子策略组用 use + filter 直接引用 provider，由核心按节点名筛选。
// （Concord 核心的 group filter 用 fancy-regex，支持 (?i) 与 (?<!)/(?!) 前后查找，
// 与脚本里的地区正则同一方言；(?i) 前缀把 JS 正则的 i 标志带过去。）
var providerMode = false;
var providerNames = [];
var providerExcludeFilter = null;
function toFilterPattern(regex) {
  if (!regex) return '';
  return (regex.ignoreCase ? '(?i)' : '') + regex.source;
}

// 屏蔽代理QUIC流量
var blockForeignQuic = ['AND,((NETWORK,UDP),(DST-PORT,443),(NOT,((OR,((RULE-SET,cn),(RULE-SET,cn_ip,no-resolve)))))),REJECT'];

// 直连节点
var directProxies = [{
  name: '🇨🇳 直连 | 双栈',
  type: 'direct'
}, {
  name: '🇨🇳 直连 | IPv4优先',
  type: 'direct',
  'ip-version': 'ipv4-prefer'
}, {
  name: '🇨🇳 直连 | IPv6优先',
  type: 'direct',
  'ip-version': 'ipv6-prefer'
}, {
  name: '🇨🇳 直连 | 仅IPv4',
  type: 'direct',
  'ip-version': 'ipv4'
}, {
  name: '🇨🇳 直连 | 仅IPv6',
  type: 'direct',
  'ip-version': 'ipv6'
}];

// 图标 URL 公共前缀
var iconBaseUrl = 'https://fastly.jsdelivr.net/gh/AIsouler/MyClash@main/Icons/svg/';

// 规则集 URL 公共前缀
var ruleSetBaseUrl = 'https://fastly.jsdelivr.net/gh/appshubcc/bett-rules@meta/geo/';

// 定义地区策略组
var regionDefinitions = [{
  name: '香港',
  flag: '🇭🇰',
  regex: /🇭🇰|香港|(?<![A-Za-z])HKG?(?![A-Za-z])|hong\s*kong/i,
  icon: "".concat(iconBaseUrl, "HongKong.svg")
}, {
  name: '日本',
  flag: '🇯🇵',
  regex: /🇯🇵|日本|东京|大阪|京都|(?<![A-Za-z])JPN?(?![A-Za-z])|japan/i,
  icon: "".concat(iconBaseUrl, "Japan.svg")
}, {
  name: '美国',
  flag: '🇺🇸',
  regex: /🇺🇸|美国|纽约|洛杉矶|旧金山|芝加哥|休斯顿|迈阿密|西雅图|波士顿|华盛顿|拉斯维加斯|圣何塞|(?<![A-Za-z])USA?(?![A-Za-z])|america|united\s*states/i,
  icon: "".concat(iconBaseUrl, "America.svg")
}, {
  name: '新加坡',
  flag: '🇸🇬',
  regex: /🇸🇬|新加坡|狮城|(?<![A-Za-z])SGP?(?![A-Za-z])|singapore/i,
  icon: "".concat(iconBaseUrl, "Singapore.svg")
}, {
  name: '台湾',
  flag: '🇹🇼',
  regex: /🇹🇼|台湾|台北|高雄|(?<![A-Za-z])TWN?(?![A-Za-z])|taiwan/i,
  icon: "".concat(iconBaseUrl, "Taiwan.svg")
}, {
  name: '韩国',
  flag: '🇰🇷',
  regex: /🇰🇷|韩国|南韩|首尔|釜山|(?<![A-Za-z])(?:KR|KOR)(?![A-Za-z])|korea|seoul/i,
  icon: "".concat(iconBaseUrl, "Korea.svg")
}];

// 定义倍率策略组
var lowRateRegionName = '低倍率节点';
var highRateRegionName = '高倍率节点';
var rateRegionDefinitions = [{
  name: lowRateRegionName,
  regex: /^(?!.*(?:剩|期)).*(?:(?<![\d.])0(\.[0-5]|[*×✕✖⨯⨉x倍]))|(?:[*×✕✖⨯⨉x]0)|^(?!.*(?:客户端|软件)).*下载|低倍|免费|(?<![A-Za-z])free(?![A-Za-z])/i,
  icon: "".concat(iconBaseUrl, "Available.svg")
}, {
  name: highRateRegionName,
  regex: /(?:[*×✕✖⨯⨉x](?:[2-9]\d*|[1-9]\d+)(?:\.\d+)?)|(?:(?<![\d.])(?:[2-9]\d*|[1-9]\d+)(?:\.\d+)?(?:倍|[*×✕✖⨯⨉x]))/i,
  icon: "".concat(iconBaseUrl, "Airport.svg")
}];

// 定义家宽（住宅/原生 IP）节点策略组
var homeRegionName = '家宽节点';
var homeRegionDefinitions = [{
  name: homeRegionName,
  regex: /家宽|住宅|原生\s*IP|家庭宽带|\bISP\b|\bRES\b|residential/i,
  icon: "".concat(iconBaseUrl, "Home.svg")
}];

// 全部策略组定义（地区 + 倍率 + 家宽），统一用于节点匹配与归类
var allRegionDefinitions = [].concat(regionDefinitions, rateRegionDefinitions, homeRegionDefinitions);

// Rule Providers 通用配置
var ruleProviderCommonDomain = {
  type: 'http',
  format: 'mrs',
  interval: 86400,
  behavior: 'domain'
};
var ruleProviderCommonIpcidr = {
  type: 'http',
  format: 'mrs',
  interval: 86400,
  behavior: 'ipcidr'
};

// 定义基础 Rule Providers
var baseRuleProviders = {
  // --- 直连规则集 ---

  private: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
    url: "".concat(ruleSetBaseUrl, "geosite/private.mrs"),
    path: './ruleset/private.mrs'
  }),
  private_ip: _objectSpread(_objectSpread({}, ruleProviderCommonIpcidr), {}, {
    url: "".concat(ruleSetBaseUrl, "geoip/private.mrs"),
    path: './ruleset/private_ip.mrs'
  }),
  games_cn: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
    url: "".concat(ruleSetBaseUrl, "geosite/category-games@cn.mrs"),
    path: './ruleset/category-games@cn.mrs'
  }),
  games_download_cn: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
    url: "".concat(ruleSetBaseUrl, "geosite/category-game-platforms-download@cn.mrs"),
    path: './ruleset/category-game-platforms-download@cn.mrs'
  }),
  synology: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
    url: "".concat(ruleSetBaseUrl, "geosite/synology.mrs"),
    path: './ruleset/synology.mrs'
  }),
  nvidia_cn: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
    url: "".concat(ruleSetBaseUrl, "geosite/nvidia@cn.mrs"),
    path: './ruleset/nvidia@cn.mrs'
  }),
  apple_cn: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
    url: "".concat(ruleSetBaseUrl, "geosite/apple@cn.mrs"),
    path: './ruleset/apple@cn.mrs'
  }),
  microsoft_cn: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
    url: "".concat(ruleSetBaseUrl, "geosite/microsoft@cn.mrs"),
    path: './ruleset/microsoft@cn.mrs'
  }),
  // 企业微信（自建规则集，Sunny-qwe/modules/WeCom.yaml，classical + yaml；
  // 来源：腾讯官方企业微信域名 IP 列表；其中 cdn-go.cn、cos.ap-guangzhou.myqcloud.com、
  // wxworklive.com 不在 geolocation-cn 里，本文件是唯一覆盖。Concord 支持
  // behavior classical + format yaml，见 crates/config/src/provider.rs。）
  wecom: {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/WeCom.yaml',
    path: './ruleset/wecom.yaml'
  },
  // 国内常用软件（自建规则集，Sunny-qwe/modules/*.yaml，classical + yaml）：
  // 每份文件只含该应用在 blackmatrix7 规则里、且未被 geolocation-cn 覆盖的域名
  // （主域名已被 RULE-SET,geolocation-cn,直连 覆盖，不重复收录）；淘宝无 bm7 文件，为自建 5 条。
  kuaishou: {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/KuaiShou.yaml',
    path: './ruleset/kuaishou.yaml'
  },
  bilibili: {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/BiliBili.yaml',
    path: './ruleset/bilibili.yaml'
  },
  wechat: {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/WeChat.yaml',
    path: './ruleset/wechat.yaml'
  },
  baidu: {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/Baidu.yaml',
    path: './ruleset/baidu.yaml'
  },
  taobao: {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/Taobao.yaml',
    path: './ruleset/taobao.yaml'
  },
  jingdong: {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/JingDong.yaml',
    path: './ruleset/jingdong.yaml'
  },
  eleme: {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/Eleme.yaml',
    path: './ruleset/eleme.yaml'
  },
  didi: {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/DiDi.yaml',
    path: './ruleset/didi.yaml'
  },
  alipay: {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/AliPay.yaml',
    path: './ruleset/alipay.yaml'
  },
  '12306': {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/12306.yaml',
    path: './ruleset/12306.yaml'
  },
  neteasemusic: {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/NetEaseMusic.yaml',
    path: './ruleset/neteasemusic.yaml'
  },
  // 抖音复用脚本已有的 bett douyin provider（geosite/douyin.mrs，约 70 域名，含 huoshan/qishui），
  // 不另建 DouYin.yaml：再写一个 douyin key 会静默覆盖它，并改动 DNS nameserver-policy 里
  // 'rule-set:douyin' 的指向，所以这里只加其余 6 个。
  xiaohongshu: {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/XiaoHongShu.yaml',
    path: './ruleset/xiaohongshu.yaml'
  },
  weibo: {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/Weibo.yaml',
    path: './ruleset/weibo.yaml'
  },
  zhihu: {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/Zhihu.yaml',
    path: './ruleset/zhihu.yaml'
  },
  pinduoduo: {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/Pinduoduo.yaml',
    path: './ruleset/pinduoduo.yaml'
  },
  meituan: {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/MeiTuan.yaml',
    path: './ruleset/meituan.yaml'
  },
  qqmusic: {
    type: 'http',
    behavior: 'classical',
    format: 'yaml',
    interval: 86400,
    url: 'https://raw.githubusercontent.com/Sunny-qwe/modules/main/QQMusic.yaml',
    path: './ruleset/qqmusic.yaml'
  },
  'geolocation-cn': _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
    url: "".concat(ruleSetBaseUrl, "geosite/geolocation-cn.mrs"),
    path: './ruleset/geolocation-cn.mrs'
  }),
  cn_ip: _objectSpread(_objectSpread({}, ruleProviderCommonIpcidr), {}, {
    url: "".concat(ruleSetBaseUrl, "geoip/cn.mrs"),
    path: './ruleset/cn_ip.mrs'
  }),
  // --- 代理规则集 ---

  'geolocation-!cn': _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
    url: "".concat(ruleSetBaseUrl, "geosite/geolocation-!cn.mrs"),
    path: './ruleset/geolocation-!cn.mrs'
  }),
  // --- 其他规则集 ---

  fakeip_filter: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
    url: "".concat(ruleSetBaseUrl, "geosite/fakeip-filter.mrs"),
    path: './ruleset/fakeip-filter.mrs'
  }),
  cn: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
    url: "".concat(ruleSetBaseUrl, "geosite/cn.mrs"),
    path: './ruleset/cn.mrs'
  }),
  douyin: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
    url: "".concat(ruleSetBaseUrl, "geosite/douyin.mrs"),
    path: './ruleset/douyin.mrs'
  })
};

// 策略组公共配置
var groupBaseOption = {
  timeout: 5000,
  url: 'https://www.apple.com/library/test/success.html',
  'max-failed-times': 3,
  'empty-fallback': 'REJECT'
};

// select策略组通用配置
var selectBaseOption = _objectSpread(_objectSpread({}, groupBaseOption), {}, {
  type: 'select'
});

// url-test策略组通用配置
var urlTestBaseOption = _objectSpread(_objectSpread({}, groupBaseOption), {}, {
  type: 'url-test',
  interval: 600,
  lazy: true,
  tolerance: 50,
  'exclude-type': 'DIRECT',
  icon: "".concat(iconBaseUrl, "Auto.svg"),
  hidden: true
});

// load-balance策略组通用配置
var loadBalanceBaseOption = _objectSpread(_objectSpread({}, groupBaseOption), {}, {
  type: 'load-balance',
  interval: 600,
  lazy: true,
  strategy: 'sticky-sessions',
  'exclude-type': 'DIRECT',
  icon: "".concat(iconBaseUrl, "RoundRobin.svg"),
  hidden: true
});

// 定义基础策略组
var baseGroups = [{
  name: '手动选择',
  baseOption: selectBaseOption,
  includeAll: true,
  icon: "".concat(iconBaseUrl, "Static.svg")
}, {
  name: '自动选择',
  baseOption: urlTestBaseOption,
  includeAll: true,
  icon: "".concat(iconBaseUrl, "Auto.svg")
}, {
  name: '负载均衡',
  baseOption: loadBalanceBaseOption,
  includeAll: true,
  icon: "".concat(iconBaseUrl, "RoundRobin.svg")
}];

// 仅用于在Bettbox上显示图形化界面
var regionServiceConfigs = regionDefinitions.map(function (region) {
  return {
    name: region.name,
    icon: region.icon,
    isRegionGroup: true
  };
});

// 定义分流策略组配置
var serviceConfigs = [].concat(_toConsumableArray(baseGroups), [{
  name: 'FCM',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  providers: {
    googlefcm: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/googlefcm.mrs"),
      path: './ruleset/googlefcm.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "Fcm.svg"),
  rules: ['RULE-SET,googlefcm,FCM']
}, {
  name: 'YouTube',
  baseOption: selectBaseOption,
  providers: {
    youtube: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/youtube.mrs"),
      path: './ruleset/youtube.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "YouTube.svg"),
  rules: ['RULE-SET,youtube,YouTube']
}, {
  name: 'Google',
  baseOption: selectBaseOption,
  providers: {
    google: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/google.mrs"),
      path: './ruleset/google.mrs'
    }),
    google_ip: _objectSpread(_objectSpread({}, ruleProviderCommonIpcidr), {}, {
      url: "".concat(ruleSetBaseUrl, "geoip/google.mrs"),
      path: './ruleset/google_ip.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "Google.svg"),
  rules: ['RULE-SET,google,Google'],
  ipRules: ['RULE-SET,google_ip,Google']
}, {
  name: 'AI',
  baseOption: selectBaseOption,
  defaultSelected: '美国',
  providers: {
    ai: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/category-ai-!cn.mrs"),
      path: './ruleset/ai.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "OpenAI.svg"),
  rules: ['RULE-SET,ai,AI', 'DOMAIN,cdn.usefathom.com,AI', 'DOMAIN-SUFFIX,intercom.io,AI', 'DOMAIN-SUFFIX,intercomcdn.com,AI']
}, {
  name: 'GitHub',
  baseOption: selectBaseOption,
  providers: {
    github: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/github.mrs"),
      path: './ruleset/github.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "GitHub.svg"),
  rules: ['RULE-SET,github,GitHub']
}, {
  name: 'Microsoft',
  baseOption: selectBaseOption,
  direct: true,
  providers: {
    microsoft: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/microsoft.mrs"),
      path: './ruleset/microsoft.mrs'
    }),
    microsoft_ip: _objectSpread(_objectSpread({}, ruleProviderCommonIpcidr), {}, {
      url: "".concat(ruleSetBaseUrl, "geoip/microsoft.mrs"),
      path: './ruleset/microsoft_ip.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "Microsoft.svg"),
  rules: ['RULE-SET,microsoft,Microsoft'],
  ipRules: ['RULE-SET,microsoft_ip,Microsoft']
}, {
  name: 'Apple',
  baseOption: selectBaseOption,
  direct: true,
  providers: {
    apple: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/apple.mrs"),
      path: './ruleset/apple.mrs'
    }),
    apple_ip: _objectSpread(_objectSpread({}, ruleProviderCommonIpcidr), {}, {
      url: "".concat(ruleSetBaseUrl, "geoip/apple.mrs"),
      path: './ruleset/apple_ip.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "Apple.svg"),
  rules: ['RULE-SET,apple,Apple'],
  ipRules: ['RULE-SET,apple_ip,Apple']
}, {
  name: 'Telegram',
  baseOption: selectBaseOption,
  providers: {
    telegram: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/telegram.mrs"),
      path: './ruleset/telegram.mrs'
    }),
    telegram_ip: _objectSpread(_objectSpread({}, ruleProviderCommonIpcidr), {}, {
      url: "".concat(ruleSetBaseUrl, "geoip/telegram.mrs"),
      path: './ruleset/telegram_ip.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "Telegram.svg"),
  rules: ['RULE-SET,telegram,Telegram'],
  ipRules: ['RULE-SET,telegram_ip,Telegram']
}, {
  name: 'Steam',
  baseOption: selectBaseOption,
  direct: true,
  providers: {
    steam: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/steam.mrs"),
      path: './ruleset/steam.mrs'
    }),
    steam_ip: _objectSpread(_objectSpread({}, ruleProviderCommonIpcidr), {}, {
      url: "".concat(ruleSetBaseUrl, "geoip/steam.mrs"),
      path: './ruleset/steam_ip.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "Steam.svg"),
  rules: ['RULE-SET,steam,Steam'],
  ipRules: ['RULE-SET,steam_ip,Steam']
}, {
  name: 'TikTok',
  baseOption: selectBaseOption,
  defaultSelected: '日本',
  providers: {
    tiktok: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/tiktok.mrs"),
      path: './ruleset/tiktok.mrs'
    }),
    tiktok_ip: _objectSpread(_objectSpread({}, ruleProviderCommonIpcidr), {}, {
      url: "".concat(ruleSetBaseUrl, "geoip/tiktok.mrs"),
      path: './ruleset/tiktok_ip.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "TikTok.svg"),
  rules: ['RULE-SET,tiktok,TikTok'],
  ipRules: ['RULE-SET,tiktok_ip,TikTok']
}, {
  name: 'Twitter',
  baseOption: selectBaseOption,
  providers: {
    twitter: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/twitter.mrs"),
      path: './ruleset/twitter.mrs'
    }),
    twitter_ip: _objectSpread(_objectSpread({}, ruleProviderCommonIpcidr), {}, {
      url: "".concat(ruleSetBaseUrl, "geoip/twitter.mrs"),
      path: './ruleset/twitter_ip.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "Twitter.svg"),
  rules: ['RULE-SET,twitter,Twitter'],
  ipRules: ['RULE-SET,twitter_ip,Twitter']
}, {
  name: 'Reddit',
  baseOption: selectBaseOption,
  providers: {
    reddit: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/reddit.mrs"),
      path: './ruleset/reddit.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "Reddit.svg"),
  rules: ['RULE-SET,reddit,Reddit']
}, {
  name: 'Meta',
  baseOption: selectBaseOption,
  providers: {
    meta: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/meta.mrs"),
      path: './ruleset/meta.mrs'
    }),
    facebook_ip: _objectSpread(_objectSpread({}, ruleProviderCommonIpcidr), {}, {
      url: "".concat(ruleSetBaseUrl, "geoip/facebook.mrs"),
      path: './ruleset/facebook_ip.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "Meta.svg"),
  rules: ['RULE-SET,meta,Meta'],
  ipRules: ['RULE-SET,facebook_ip,Meta']
}, {
  name: 'Line',
  baseOption: selectBaseOption,
  providers: {
    line: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/line.mrs"),
      path: './ruleset/line.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "Line.svg"),
  rules: ['RULE-SET,line,Line']
}, {
  name: 'Netflix',
  baseOption: selectBaseOption,
  providers: {
    netflix: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/netflix.mrs"),
      path: './ruleset/netflix.mrs'
    }),
    netflix_ip: _objectSpread(_objectSpread({}, ruleProviderCommonIpcidr), {}, {
      url: "".concat(ruleSetBaseUrl, "geoip/netflix.mrs"),
      path: './ruleset/netflix_ip.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "Netflix.svg"),
  rules: ['RULE-SET,netflix,Netflix'],
  ipRules: ['RULE-SET,netflix_ip,Netflix']
}, {
  name: 'Emby',
  baseOption: selectBaseOption,
  direct: true,
  providers: {
    emby: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/category-emby.mrs"),
      path: './ruleset/emby.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "Emby.svg"),
  rules: ['RULE-SET,emby,Emby']
}, {
  name: 'PikPak',
  baseOption: selectBaseOption,
  direct: true,
  providers: {
    pikpak: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/pikpak.mrs"),
      path: './ruleset/pikpak.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "PikPak.svg"),
  rules: ['RULE-SET,pikpak,PikPak']
}, {
  name: 'Spotify',
  baseOption: selectBaseOption,
  direct: true,
  providers: {
    spotify: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/spotify.mrs"),
      path: './ruleset/spotify.mrs'
    }),
    spotify_ip: _objectSpread(_objectSpread({}, ruleProviderCommonIpcidr), {}, {
      url: "".concat(ruleSetBaseUrl, "geoip/spotify.mrs"),
      path: './ruleset/spotify_ip.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "Spotify.svg"),
  rules: ['RULE-SET,spotify,Spotify'],
  ipRules: ['RULE-SET,spotify_ip,Spotify']
}, {
  name: 'Crypto',
  baseOption: selectBaseOption,
  defaultSelected: '日本',
  providers: {
    cryptocurrency: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/category-cryptocurrency.mrs"),
      path: './ruleset/cryptocurrency.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "Bitcoin.svg"),
  rules: ['RULE-SET,cryptocurrency,Crypto']
}, {
  name: 'PayPal',
  baseOption: selectBaseOption,
  defaultSelected: '美国',
  providers: {
    paypal: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/paypal.mrs"),
      path: './ruleset/paypal.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "PayPal.svg"),
  rules: ['RULE-SET,paypal,PayPal']
}, {
  name: 'Patreon',
  baseOption: selectBaseOption,
  defaultSelected: '香港',
  providers: {
    patreon: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/patreon.mrs"),
      path: './ruleset/patreon.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "Patreon.svg"),
  rules: ['RULE-SET,patreon,Patreon']
}, {
  name: 'EHentai',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '美国',
  providers: {
    ehentai: _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/ehentai.mrs"),
      path: './ruleset/ehentai.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "EHentai.svg"),
  rules: ['RULE-SET,ehentai,EHentai']
}, {
  name: 'AdBlock',
  baseOption: selectBaseOption,
  reject: true,
  priority: true,
  providers: {
    'category-ads': _objectSpread(_objectSpread({}, ruleProviderCommonDomain), {}, {
      url: "".concat(ruleSetBaseUrl, "geosite/category-ads.mrs"),
      path: './ruleset/category-ads.mrs'
    })
  },
  icon: "".concat(iconBaseUrl, "AdBlock.svg"),
  rules: ['RULE-SET,category-ads,AdBlock']
},
// --- 国内常用软件（自建规则集，见 baseRuleProviders；每项单独成组，默认走直连）---
// 之前这些规则直接指向“直连”，所以代理页面上看不到它们；改成每应用一个策略组后，
// 代理页面会出现这 12 个组（默认选中“直连”，分流结果不变），以后想换出口直接在组里点。
// 注意：geolocation-cn 的规则仍在 prefixRules 里排在前面，主域名先被它匹配走直连，
// 这里的规则只接住各应用未被 geolocation-cn 覆盖的域名（与之前一致）。
{
  name: '企业微信',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/WeCom.png?v=2',
  rules: ['RULE-SET,wecom,企业微信']
}, {
  name: '快手',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/kuaishou.svg',
  rules: ['RULE-SET,kuaishou,快手']
}, {
  name: '哔哩哔哩',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/bilibili.svg',
  rules: ['RULE-SET,bilibili,哔哩哔哩']
}, {
  name: '微信',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/wechat.svg',
  rules: ['RULE-SET,wechat,微信']
}, {
  name: '百度',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/baidu.svg',
  rules: ['RULE-SET,baidu,百度']
}, {
  name: '淘宝',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/taobao.svg',
  rules: ['RULE-SET,taobao,淘宝']
}, {
  name: '京东',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/JD.svg',
  rules: ['RULE-SET,jingdong,京东']
}, {
  name: '饿了么',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/Eleme.png?v=2',
  rules: ['RULE-SET,eleme,饿了么']
}, {
  name: '滴滴',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/DiDi.svg',
  rules: ['RULE-SET,didi,滴滴']
}, {
  name: '支付宝',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/alipay.svg',
  rules: ['RULE-SET,alipay,支付宝']
}, {
  name: '12306',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/12306.png?v=2',
  rules: ['RULE-SET,12306,12306']
}, {
  name: '网易云音乐',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/neteasecloudmusic.svg',
  rules: ['RULE-SET,neteasemusic,网易云音乐']
}, {
  name: '抖音',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/Douyin.svg',
  rules: ['RULE-SET,douyin,抖音']
}, {
  name: '小红书',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/xiaohongshu.svg',
  rules: ['RULE-SET,xiaohongshu,小红书']
}, {
  name: '微博',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/sinaweibo.svg',
  rules: ['RULE-SET,weibo,微博']
}, {
  name: '知乎',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/zhihu.svg',
  rules: ['RULE-SET,zhihu,知乎']
}, {
  name: '拼多多',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/Pinduoduo.png?v=2',
  rules: ['RULE-SET,pinduoduo,拼多多']
}, {
  name: '美团',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/meituan.svg',
  rules: ['RULE-SET,meituan,美团']
}, {
  name: 'QQ音乐',
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: '直连',
  icon: 'https://cdn.jsdelivr.net/gh/Sunny-qwe/modules@main/icons/QQMusic.png?v=2',
  rules: ['RULE-SET,qqmusic,QQ音乐']
}], _toConsumableArray(regionServiceConfigs));

/**
 * 适配 Bettbox 策略组开关
 * 声明哪些开关属于策略组：基础策略组 + 全部分流策略组。
 */
Compatible_With_Bettbox.policyGroupOptions = serviceConfigs.map(function (svc) {
  return svc.name;
});

// ---节点过滤、重命名及验证---

/**
 * 零宽/不可见字符：部分机场会在节点名中逐字符插入这类字符（如 H\u200BK），会打断地区、倍率等正则匹配。
 *
 * 刻意排除三类「有语义」的字符，避免误伤：
 * - U+200C / U+200D（ZWNJ / ZWJ）：参与连字与 emoji 组合，删掉会改变字形；
 * - U+FE00–U+FE0F 及 U+E0100–U+E01EF（变体选择符）：控制 emoji 呈现方式。
 * 其余零宽/不可见字符不含任何语义，只用于干扰匹配，可安全忽略。
 */
var invisibleCharsRegex = /[\u00AD\u180E\u200B\u200E\u200F\u202A-\u202E\u2060-\u206F\uFEFF\u115F\u1160\u3164\uFFA0]/g;

/**
 * 取节点名「可用于匹配」的形式：剥离零宽/不可见字符
 */
function toMatchableName(name) {
  return typeof name === 'string' ? name.replace(invisibleCharsRegex, '') : name;
}

/**
 * 节点匹配缓存，避免重复执行正则
 */
var regionMatchCache = new Map();
function getMatchedRegions(proxyName) {
  if (regionMatchCache.has(proxyName)) {
    return regionMatchCache.get(proxyName);
  }
  var matchableName = toMatchableName(proxyName);
  var regions = allRegionDefinitions.filter(function (region) {
    return region.regex.test(matchableName);
  });
  regionMatchCache.set(proxyName, regions);
  return regions;
}

/**
 * 标准化节点名称：补全地区国旗、折叠多余空格，并预缓存匹配结果
 */
var flagRegex = /(?:\uD83C[\uDDE6-\uDDFF]){2}/;
function normalizeProxyName(proxy) {
  var _originalName$match, _matchedRegions$find;
  var originalName = proxy.name;
  var flag = (_originalName$match = originalName.match(flagRegex)) === null || _originalName$match === void 0 ? void 0 : _originalName$match[0];
  var nameWithoutFlag = (flag ? originalName.replace(flag, '') : originalName).replace(/\s+/g, ' ').trim();
  var matchedRegions = getMatchedRegions(originalName);
  var regionFlag = flag || ((_matchedRegions$find = matchedRegions.find(function (region) {
    return region.flag;
  })) === null || _matchedRegions$find === void 0 ? void 0 : _matchedRegions$find.flag);
  var normalizedName = regionFlag ? "".concat(regionFlag, " ").concat(nameWithoutFlag) : nameWithoutFlag;
  if (normalizedName !== originalName) {
    regionMatchCache.set(normalizedName, matchedRegions);
  }
  return normalizedName === originalName ? proxy : _objectSpread(_objectSpread({}, proxy), {}, {
    name: normalizedName
  });
}

/**
 * 修复 dialer-proxy 引用：目标被重命名则更新，被移除或不存在则删除引用
 */
function fixDialerProxy(proxy, renameMap, normalizedProxyNames) {
  var target = proxy['dialer-proxy'];
  if (!target) return proxy;
  if (renameMap.has(target)) {
    return _objectSpread(_objectSpread({}, proxy), {}, {
      'dialer-proxy': renameMap.get(target)
    });
  }
  if (normalizedProxyNames.has(target)) {
    return proxy;
  }
  var copy = _objectSpread({}, proxy);
  delete copy['dialer-proxy'];
  return copy;
}

/**
 * 读取代理 IP 版本偏好：仅其中一个开关开启时返回对应偏好，
 * 同时开启或同时关闭时返回 null（不应用任何偏好，节点保持原样）
 */
function getIpVersionPreference() {
  var ipv4PreferEnabled = ruleOptionsEnable.代理IPV4优先;
  var ipv6PreferEnabled = ruleOptionsEnable.代理IPV6优先;
  if (ipv4PreferEnabled && !ipv6PreferEnabled) return 'ipv4-prefer';
  if (ipv6PreferEnabled && !ipv4PreferEnabled) return 'ipv6-prefer';
  return null;
}

/**
 * 过滤并标准化节点：剔除内置/信息节点、按配置过滤、去重、修复 dialer-proxy 引用，空列表时抛错
 */
function filterAndNormalizeProxies(config) {
  var _rateRegionDefinition, _rateRegionDefinition2;
  regionMatchCache.clear();

  // FlClash 适配：每次运行先复位 provider 模式状态（JSC 上下文可能复用）。
  providerMode = false;
  providerNames = [];
  providerExcludeFilter = null;
  var filterLowRateProxiesEnabled = ruleOptionsEnable.过滤低倍率节点;
  var filterHighRateProxiesEnabled = ruleOptionsEnable.过滤高倍率节点;
  var filterNonRegionProxiesEnabled = ruleOptionsEnable.过滤非地区节点;
  var lowRateRegex = filterLowRateProxiesEnabled ? (_rateRegionDefinition = rateRegionDefinitions.find(function (r) {
    return r.name === lowRateRegionName;
  })) === null || _rateRegionDefinition === void 0 ? void 0 : _rateRegionDefinition.regex : null;
  var highRateRegex = filterHighRateProxiesEnabled ? (_rateRegionDefinition2 = rateRegionDefinitions.find(function (r) {
    return r.name === highRateRegionName;
  })) === null || _rateRegionDefinition2 === void 0 ? void 0 : _rateRegionDefinition2.regex : null;
  var originalProxies = config.proxies || [];
  var filteredRawProxies = originalProxies.filter(function (proxy) {
    var _proxy$type;
    var type = String((_proxy$type = proxy.type) !== null && _proxy$type !== void 0 ? _proxy$type : '').toLowerCase();
    if (type === 'direct' || type === 'reject' || type === 'rematch') return false;
    var matchableName = toMatchableName(proxy.name);
    if (lowRateRegex !== null && lowRateRegex !== void 0 && lowRateRegex.test(matchableName) || highRateRegex !== null && highRateRegex !== void 0 && highRateRegex.test(matchableName)) return false;
    if (!filterNonRegionProxiesEnabled) return true;
    var isRegionProxy = getMatchedRegions(proxy.name).some(function (region) {
      return regionDefinitions.includes(region);
    });
    return isRegionProxy || !excludeFilter.test(matchableName);
  });
  var renameMap = new Map();
  var normalizedProxies = [];
  var uniqueNames = new Set();
  var _iterator = _createForOfIteratorHelper(filteredRawProxies),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var rawProxy = _step.value;
      var normalized = normalizeProxyName(rawProxy);
      if (normalized.name !== rawProxy.name) {
        renameMap.set(rawProxy.name, normalized.name);
      }
      if (!uniqueNames.has(normalized.name)) {
        uniqueNames.add(normalized.name);
        normalizedProxies.push(normalized);
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  var normalizedProxyNames = new Set(normalizedProxies.map(function (p) {
    return p.name;
  }));
  var filteredProxies = normalizedProxies.map(function (proxy) {
    return fixDialerProxy(proxy, renameMap, normalizedProxyNames);
  });
  if (!filteredProxies.length) {
    // FlClash 适配：没有内联节点时，若存在 proxy-providers 则改走 provider 模式，
    // 叶子组用 use + filter 取节点；两者都没有时才抛错。
    var providers = config && config['proxy-providers'] || {};
    var providerKeys = Object.keys(providers);
    if (providerKeys.length > 0) {
      providerMode = true;
      providerNames = providerKeys;
      providerExcludeFilter = toFilterPattern(excludeFilter);
      return [];
    }
    throw new Error('配置文件中未找到任何代理节点，请使用机场提供的配置文件进行覆写');
  }
  var ipVersionPreference = getIpVersionPreference();
  if (ipVersionPreference) {
    return filteredProxies.map(function (proxy) {
      return proxy['ip-version'] === ipVersionPreference ? proxy : _objectSpread(_objectSpread({}, proxy), {}, {
        'ip-version': ipVersionPreference
      });
    });
  }
  return filteredProxies;
}

// ---构建地区组和倍率组---

/**
 * 构建地区策略组，可附带自动选择组
 */
function createRegionGroup(name, icon, proxies, regionRegex) {
  var generateRegionAutoSelectEnabled = ruleOptionsEnable.生成地区自动选择组;
  var hideManualSelectGroupEnabled = ruleOptionsEnable.隐藏地区手动选择组;

  // FlClash 适配（provider 模式）：用 use + filter 让核心按节点名筛选 provider 节点。
  if (providerMode) {
    var filter = regionRegex ? toFilterPattern(regionRegex) : '';
    var exclude = providerExcludeFilter ? {
      'exclude-filter': providerExcludeFilter
    } : {};
    if (generateRegionAutoSelectEnabled) {
      var urlTestName = "".concat(name, "-\u81EA\u52A8\u9009\u62E9");
      return [_objectSpread(_objectSpread(_objectSpread(_objectSpread({}, selectBaseOption), {}, {
        name: name,
        icon: icon,
        proxies: [urlTestName],
        use: _toConsumableArray(providerNames)
      }, filter ? {
        filter: filter
      } : {}), exclude), {}, {
        hidden: hideManualSelectGroupEnabled
      }), _objectSpread(_objectSpread(_objectSpread({}, urlTestBaseOption), {}, {
        name: urlTestName,
        use: _toConsumableArray(providerNames)
      }, filter ? {
        filter: filter
      } : {}), exclude)];
    }
    return [_objectSpread(_objectSpread(_objectSpread(_objectSpread({}, selectBaseOption), {}, {
      name: name,
      icon: icon,
      use: _toConsumableArray(providerNames)
    }, filter ? {
      filter: filter
    } : {}), exclude), {}, {
      hidden: hideManualSelectGroupEnabled
    })];
  }
  if (generateRegionAutoSelectEnabled) {
    var _urlTestName = "".concat(name, "-\u81EA\u52A8\u9009\u62E9");
    return [_objectSpread(_objectSpread({}, selectBaseOption), {}, {
      name: name,
      icon: icon,
      proxies: [].concat(_toConsumableArray(proxies), [_urlTestName]),
      hidden: hideManualSelectGroupEnabled
    }), _objectSpread(_objectSpread({}, urlTestBaseOption), {}, {
      name: _urlTestName,
      proxies: proxies
    })];
  }
  return [_objectSpread(_objectSpread({}, selectBaseOption), {}, {
    name: name,
    icon: icon,
    proxies: proxies,
    hidden: hideManualSelectGroupEnabled
  })];
}

/**
 * 将节点按地区/倍率归类，构建地区策略组、倍率策略组与“其他节点”组
 */
function buildRegionGroups(filteredProxies, customProxies) {
  var generateRateGroupEnabled = ruleOptionsEnable.生成高低倍率组;
  var generateHomeGroupEnabled = ruleOptionsEnable.生成家宽节点组;
  var isRegionGroupEnabled = function isRegionGroupEnabled(region) {
    return ruleOptionsEnable[region.name] !== false;
  };

  // FlClash 适配（provider 模式）：没有内联节点可按名归类时，直接按地区定义生成
  // 带 use + filter 的组；“其他节点”组无法用 filter 表达（需否定全部地区正则），跳过。
  if (providerMode) {
    var providerRegionGroups = [];
    var _iterator2 = _createForOfIteratorHelper(allRegionDefinitions),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        var r = _step2.value;
        if (!isRegionGroupEnabled(r)) continue;
        if (!generateRateGroupEnabled && rateRegionDefinitions.includes(r)) continue;
        if (!generateHomeGroupEnabled && homeRegionDefinitions.includes(r)) continue;
        _callSpread(providerRegionGroups.push, providerRegionGroups, _toConsumableArray(createRegionGroup(r.name, r.icon, [], r.regex)));
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    return providerRegionGroups;
  }
  var regionGroups = Object.fromEntries(allRegionDefinitions.map(function (_ref) {
    var name = _ref.name;
    return [name, []];
  }));
  var otherProxies = [];
  for (var _i = 0, _arr = [].concat(_toConsumableArray(filteredProxies), _toConsumableArray(customProxies)); _i < _arr.length; _i++) {
    var proxy = _arr[_i];
    var matchedRegions = getMatchedRegions(proxy.name);
    var isRegionProxy = matchedRegions.some(function (region) {
      return regionDefinitions.includes(region) && isRegionGroupEnabled(region);
    });
    var _iterator3 = _createForOfIteratorHelper(matchedRegions),
      _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
        var region = _step3.value;
        regionGroups[region.name].push(proxy.name);
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
    if (!isRegionProxy) {
      otherProxies.push(proxy.name);
    }
  }
  var generatedRegionGroups = allRegionDefinitions.filter(function (r) {
    return regionGroups[r.name].length > 0 && isRegionGroupEnabled(r) && (generateRateGroupEnabled || !rateRegionDefinitions.includes(r)) && (generateHomeGroupEnabled || !homeRegionDefinitions.includes(r));
  }).flatMap(function (r) {
    return createRegionGroup(r.name, r.icon, regionGroups[r.name]);
  });
  if (otherProxies.length > 0) {
    _callSpread(generatedRegionGroups.push, generatedRegionGroups, _toConsumableArray(createRegionGroup('其他节点', "".concat(iconBaseUrl, "WorldMap.svg"), otherProxies)));
  }
  return generatedRegionGroups;
}

// ---构建自定义节点组---

/**
 * 处理自定义节点：标准化名称、与订阅节点重名时添加“自建-”前缀、内部去重，
 * 并构建“自建节点”策略组。
 * 自定义节点不参与订阅节点过滤，也不参与 hosts 改写及 DNS 域名处理。
 */
function buildCustomizeGroups(filteredProxies) {
  var customizeList = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : customizeProxies;
  var chainEnabled = ruleOptionsEnable.链式代理;
  if (!customizeList.length) {
    if (chainEnabled) {
      throw new Error('启用失败，请在脚本中添加自定义节点后尝试');
    }
    return {
      customProxies: [],
      customProxyNames: [],
      customGroup: null
    };
  }
  var usedNames = new Set(filteredProxies.map(function (p) {
    return p.name;
  }));
  var customPrefix = '自建-';
  var customProxies = [];
  var _iterator4 = _createForOfIteratorHelper(customizeList),
    _step4;
  try {
    for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
      var proxy = _step4.value;
      var normalized = normalizeProxyName(proxy);
      var name = normalized.name;
      while (usedNames.has(name)) {
        name = normalizeProxyName({
          name: "".concat(customPrefix).concat(name)
        }).name.replace("".concat(customPrefix, " "), customPrefix);
      }
      usedNames.add(name);
      var customProxy = name === normalized.name ? normalized : _objectSpread(_objectSpread({}, normalized), {}, {
        name: name
      });
      if (chainEnabled && customProxy['dialer-proxy'] !== dialerProxyName) {
        customProxy = _objectSpread(_objectSpread({}, customProxy), {}, {
          'dialer-proxy': dialerProxyName
        });
      }
      customProxies.push(customProxy);
    }
  } catch (err) {
    _iterator4.e(err);
  } finally {
    _iterator4.f();
  }
  var customProxyNames = customProxies.map(function (p) {
    return p.name;
  });
  var customGroup = _objectSpread(_objectSpread({}, selectBaseOption), {}, {
    name: chainEnabled ? '链式落地' : '自建节点',
    proxies: customProxyNames,
    icon: "".concat(iconBaseUrl, "Server.svg")
  });
  return {
    customProxies: customProxies,
    customProxyNames: customProxyNames,
    customGroup: customGroup
  };
}

// ---构建基础策略组和分流策略组---

/**
 * 构建基础/分流策略组/部分节点组、GLOBAL 组与规则集，并汇总分流规则
 */
function buildFunctionalGroups(filteredProxies, generatedRegionGroups, customizeInfo) {
  var minimalModeEnabled = ruleOptionsEnable.极简国内外分流模式;
  var addAllNodesToServiceGroupsEnabled = ruleOptionsEnable.分流组添加所有节点;
  var chainEnabled = ruleOptionsEnable.链式代理;
  var hideManualSelectGroupEnabled = ruleOptionsEnable.隐藏地区手动选择组;
  var functionalGroups = [];
  var functionalRules = [];
  var functionalIpRules = [];
  var priorityRules = [];
  var finalRuleProviders = _objectSpread({}, baseRuleProviders);
  var serviceGroupConfigs = serviceConfigs.filter(function (svc) {
    return !svc.isRegionGroup;
  });
  var _ref2 = customizeInfo || {},
    _ref2$customProxyName = _ref2.customProxyNames,
    customProxyNames = _ref2$customProxyName === void 0 ? [] : _ref2$customProxyName,
    _ref2$customGroup = _ref2.customGroup,
    customGroup = _ref2$customGroup === void 0 ? null : _ref2$customGroup;
  var filteredProxyNames = filteredProxies.map(function (p) {
    return p.name;
  });
  var allProxiesNames = [].concat(_toConsumableArray(filteredProxyNames), _toConsumableArray(customProxyNames));
  var groupNamesOfSelect = generatedRegionGroups.filter(function (g) {
    return g.type === 'select';
  }).map(function (g) {
    return g.name;
  });
  var baseGroupNames = baseGroups.filter(function (g) {
    return ruleOptionsEnable[g.name];
  }).map(function (g) {
    return g.name;
  });
  var customGroupNames = customGroup ? [customGroup.name] : [];
  var chainGroup = chainEnabled && customGroup ? _objectSpread(_objectSpread({}, selectBaseOption), {}, {
    name: dialerProxyName,
    proxies: filteredProxyNames,
    icon: "".concat(iconBaseUrl, "Bypass.svg")
  }) : null;
  if (minimalModeEnabled) {
    var autoSelectGroupEnabled = ruleOptionsEnable.自动选择;
    var _finalRuleProviders = _objectSpread({}, baseRuleProviders);
    var defaultGroup = _objectSpread(_objectSpread(_objectSpread({}, selectBaseOption), {}, {
      name: '默认代理'
    }, providerMode ? _objectSpread({
      proxies: _toConsumableArray(autoSelectGroupEnabled ? ['自动选择'] : []),
      use: _toConsumableArray(providerNames)
    }, providerExcludeFilter ? {
      'exclude-filter': providerExcludeFilter
    } : {}) : {
      proxies: [].concat(_toConsumableArray(allProxiesNames), _toConsumableArray(autoSelectGroupEnabled ? ['自动选择'] : []))
    }), {}, {
      icon: "".concat(iconBaseUrl, "Proxy.svg")
    });
    var autoSelectGroup = _objectSpread(_objectSpread(_objectSpread({}, urlTestBaseOption), {}, {
      name: '自动选择'
    }, providerMode ? _objectSpread({
      use: _toConsumableArray(providerNames)
    }, providerExcludeFilter ? {
      'exclude-filter': providerExcludeFilter
    } : {}) : {
      proxies: allProxiesNames
    }), {}, {
      hidden: true
    });
    var _directGroup = _objectSpread(_objectSpread({}, selectBaseOption), {}, {
      name: '直连',
      proxies: _toConsumableArray(directProxies.map(function (p) {
        return p.name;
      })),
      icon: "".concat(iconBaseUrl, "China.svg"),
      hidden: true
    });
    var _globalGroup = _objectSpread(_objectSpread({}, selectBaseOption), {}, {
      name: 'GLOBAL',
      proxies: ['默认代理'].concat(_toConsumableArray(customGroupNames), _toConsumableArray(chainGroup ? [chainGroup.name] : []), _toConsumableArray(autoSelectGroupEnabled ? [autoSelectGroup.name] : []), ['直连']),
      icon: "".concat(iconBaseUrl, "Global.svg")
    });
    return {
      globalGroup: _globalGroup,
      functionalGroups: [defaultGroup].concat(_toConsumableArray(autoSelectGroupEnabled ? [autoSelectGroup] : [])),
      functionalRules: [],
      functionalIpRules: [],
      priorityRules: [],
      finalRuleProviders: _finalRuleProviders,
      chainGroup: chainGroup,
      directGroup: _directGroup
    };
  }
  functionalGroups.push(_objectSpread(_objectSpread({}, selectBaseOption), {}, {
    name: '默认代理',
    proxies: [].concat(_toConsumableArray(groupNamesOfSelect), _toConsumableArray(baseGroupNames), customGroupNames),
    icon: "".concat(iconBaseUrl, "Proxy.svg")
  }));
  var _iterator5 = _createForOfIteratorHelper(serviceGroupConfigs),
    _step5;
  try {
    for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
      var _ref3;
      var svc = _step5.value;
      if (!ruleOptionsEnable[svc.name]) continue;
      _callSpread((_ref3 = svc.priority ? priorityRules : functionalRules).push, _ref3, _toConsumableArray(svc.rules || []));
      _callSpread(functionalIpRules.push, functionalIpRules, _toConsumableArray(svc.ipRules || []));
      Object.assign(finalRuleProviders, svc.providers || {});
      var groupProxies = svc.includeAll ? _toConsumableArray(allProxiesNames) : svc.reject ? ['REJECT', 'REJECT-DROP', 'PASS'] : ['默认代理'].concat(_toConsumableArray(customGroupNames), _toConsumableArray(baseGroupNames), _toConsumableArray(groupNamesOfSelect), _toConsumableArray(addAllNodesToServiceGroupsEnabled ? allProxiesNames : []), _toConsumableArray(svc.direct ? ['直连'] : []));
      var selected = groupProxies.includes(svc.defaultSelected) ? svc.defaultSelected : undefined;

      // FlClash 适配（provider 模式）：includeAll 的组改用 use 直接引用全部 provider，
      // 不再列内联节点名；exclude-filter 挡掉订阅里的“剩余流量/套餐到期”等信息节点。
      var providerLeaf = providerMode && svc.includeAll;
      functionalGroups.push(_objectSpread(_objectSpread(_objectSpread(_objectSpread({}, svc.baseOption), {}, {
        name: svc.name
      }, svc.icon && {
        icon: svc.icon
      }), providerLeaf ? _objectSpread({
        use: _toConsumableArray(providerNames)
      }, providerExcludeFilter ? {
        'exclude-filter': providerExcludeFilter
      } : {}) : {
        proxies: groupProxies
      }), selected !== undefined && {
        'default-selected': selected
      }));
    }
  } catch (err) {
    _iterator5.e(err);
  } finally {
    _iterator5.f();
  }
  functionalGroups.push(_objectSpread(_objectSpread({}, selectBaseOption), {}, {
    name: '漏网之鱼',
    proxies: ['默认代理', '直连'].concat(_toConsumableArray(groupNamesOfSelect)),
    icon: "".concat(iconBaseUrl, "Stack.svg")
  }));
  var directGroup = _objectSpread(_objectSpread({}, selectBaseOption), {}, {
    name: '直连',
    proxies: _toConsumableArray(directProxies.map(function (p) {
      return p.name;
    })),
    icon: "".concat(iconBaseUrl, "China.svg"),
    hidden: hideManualSelectGroupEnabled
  });
  var globalGroup = _objectSpread(_objectSpread({}, selectBaseOption), {}, {
    name: 'GLOBAL',
    proxies: [].concat(_toConsumableArray(functionalGroups.map(function (g) {
      return g.name;
    })), _toConsumableArray(customGroupNames), _toConsumableArray(chainGroup ? [chainGroup.name] : []), [directGroup.name], _toConsumableArray(generatedRegionGroups.map(function (g) {
      return g.name;
    }))),
    icon: "".concat(iconBaseUrl, "Global.svg")
  });
  return {
    globalGroup: globalGroup,
    functionalGroups: functionalGroups,
    functionalRules: functionalRules,
    functionalIpRules: functionalIpRules,
    priorityRules: priorityRules,
    finalRuleProviders: finalRuleProviders,
    chainGroup: chainGroup,
    directGroup: directGroup
  };
}

// ---dns和hosts相关处理---

// 常见的公共 DNS，用于过滤订阅中的公共 DNS
var commonDnsList = [
// ==================== 国内 ====================

// 阿里 AliDNS（阿里云）
'223.5.5.5', '223.6.6.6', '2400:3200::1', '2400:3200:baba::1', 'alidns',
// 腾讯 DNSPod（腾讯云）
'119.29.29.29', '119.28.28.28', '182.254.116.116', '182.254.118.118', '1.12.12.12', '120.53.53.53', '2402:4e00::', '2402:4e00:1::', 'doh.pub', 'dot.pub', 'dns.pub', 'dnspod',
// 114DNS（南京信风）
'114.114.114.114', '114.114.115.115', '114.114.114.119', '114.114.115.119', '114.114.114.110', '114.114.115.110',
// 百度 BaiduDNS
'180.76.76.76', '2400:da00::6666', 'dns.baidu',
// CNNIC SDNS（中国互联网络信息中心）
'1.2.4.8', '210.2.4.8', '2001:dc7:1000::1', 'cnnic',
// 360 安全 DNS
'101.226.4.6', '218.30.118.6', '123.125.81.6', '140.207.198.6', '2400:8800:1::6', '2400:8800:2::6', 'doh.360', 'dot.360', 'dns.360',
// 火山引擎（字节跳动）
'180.184.1.1', '180.184.2.2',
// OneDNS（微步在线，拦截版/纯净版/家庭版）
'117.50.11.11', '117.50.22.22', '52.80.66.66', '117.50.10.10', '52.80.52.52', '117.50.60.30', '52.80.60.30', '2400:7fc0:849e:200::4', '2404:c2c0:85d8:901::4', '2400:7fc0:849e:200::8', '2404:c2c0:85d8:901::8', 'onedns.net',
// 清华大学 TUNA
'101.6.6.6', '2001:da8::666',
// 下一代互联网国家工程中心（IPv6 公共 DNS）
'240c::6666', '240c::6644',
// 中国科学技术大学（教育网防污染）
'202.141.162.123', '202.141.178.13',
// Quad101（TWNIC，中国台湾）
'101.101.101.101', '101.102.103.104', '2001:de4::101', '2001:de4::102', 'quad101', 'twnic',
// ==================== 国外 ====================

// Cloudflare
'1.1.1.1', '1.0.0.1', '1.1.1.2', '1.0.0.2', '1.1.1.3', '1.0.0.3', '2606:4700:4700::1111', '2606:4700:4700::1001', '2606:4700:4700::1112', '2606:4700:4700::1002', '2606:4700:4700::1113', '2606:4700:4700::1003', 'dns.cloudflare', 'cloudflare-dns', 'one.one.one.one',
// Google Public DNS
'8.8.8.8', '8.8.4.4', '2001:4860:4860::8888', '2001:4860:4860::8844', '2001:4860:4860::6464', '2001:4860:4860::64', 'dns.google',
// Quad9（推荐 Secure / Secured / Unsecured / ECS）
'9.9.9.9', '9.9.9.10', '9.9.9.11', '149.112.112.9', '149.112.112.10', '149.112.112.11', '149.112.112.112', '2620:fe::fe', '2620:fe::9', '2620:fe::10', '2620:fe::11', 'quad9',
// Cisco OpenDNS（含 FamilyShield/DoH）
'208.67.222.222', '208.67.220.220', '208.67.222.123', '208.67.220.123', '146.112.41.2', '146.112.41.3', '146.112.41.4', '146.112.41.5', '2620:119:35::35', '2620:119:53::53', '2620:119:35::123', '2620:119:53::123', '2620:119:fc::2', '2620:119:fc::3', '2620:119:fc::4', '2620:119:fc::5', '2620:0:ccc::2', '2620:0:ccd::2', 'opendns',
// AdGuard DNS（含家庭版/无过滤版）
'94.140.14.14', '94.140.15.15', '94.140.14.15', '94.140.15.16', '94.140.14.140', '94.140.14.141', '2a10:50c0::ad1:ff', '2a10:50c0::ad2:ff', '2a10:50c0::bad1:ff', '2a10:50c0::bad2:ff', '2a10:50c0::1:ff', '2a10:50c0::2:ff', 'adguard',
// Control D（免费解析 0-5 档 + DoH/DoT 引导端点）
'76.76.2.0', '76.76.2.1', '76.76.2.2', '76.76.2.3', '76.76.2.4', '76.76.2.5', '76.76.2.11', '76.76.10.0', '76.76.10.1', '76.76.10.2', '76.76.10.3', '76.76.10.4', '76.76.10.5', '76.76.10.11', '76.76.19.19', '76.223.122.150', '2606:1a40::', '2606:1a40::1', '2606:1a40::2', '2606:1a40::3', '2606:1a40::4', '2606:1a40::5', '2606:1a40::11', '2606:1a40:1::', '2606:1a40:1::1', '2606:1a40:1::2', '2606:1a40:1::3', '2606:1a40:1::4', '2606:1a40:1::5', '2606:1a40:1::11', 'controld',
// CleanBrowsing（安全/家庭/成人版 IPv6）
'185.228.168.9', '185.228.169.9', '185.228.168.10', '185.228.169.11', '185.228.168.168', '185.228.169.168', '2a0d:2a00:1::', '2a0d:2a00:1::1', '2a0d:2a00:1::2', '2a0d:2a00:2::', '2a0d:2a00:2::1', '2a0d:2a00:2::2', 'cleanbrowsing',
// Yandex DNS（Basic/Safe/Family）
'77.88.8.8', '77.88.8.1', '77.88.8.88', '77.88.8.2', '77.88.8.7', '77.88.8.3', '2a02:6b8::feed:0ff', '2a02:6b8:0:1::feed:0ff', '2a02:6b8::feed:bad', '2a02:6b8:0:1::feed:bad', '2a02:6b8::feed:a11', '2a02:6b8:0:1::feed:a11', 'yandex',
// Neustar UltraDNS
'156.154.70.1', '156.154.71.1', '156.154.70.2', '156.154.71.2', '2610:a1:1018::1', '2610:a1:1019::1',
// Mullvad DNS（无过滤/广告/base/extended/family/all，公共服务已于 2026-11 关停，保留历史条目）
'194.242.2.2', '194.242.2.3', '194.242.2.4', '194.242.2.5', '194.242.2.6', '194.242.2.9', '2a07:e340::2', '2a07:e340::3', '2a07:e340::4', '2a07:e340::5', '2a07:e340::6', '2a07:e340::9', 'mullvad',
// Hurricane Electric
'74.82.42.42', '2001:470:20::2', 'ordns.he.net',
// DNS.SB
'185.222.222.222', '45.11.45.11', '2a09::', '2a11::', 'dns.sb', 'doh.sb',
// Level3 / Lumen
'4.2.2.1', '4.2.2.2', '4.2.2.3', '4.2.2.4', '4.2.2.5', '4.2.2.6',
// Comodo Secure DNS
'8.26.56.26', '8.20.247.20', 'comodo',
// Neustar UltraDNS（原 Verisign Public DNS，2020-12 转让至 Neustar）
'64.6.64.6', '64.6.65.6',
// Oracle OCI Recursive DNS（原 Dyn）
'216.146.35.35', '216.146.36.36',
// NextDNS
'nextdns',
// Apple
'dns.apple'];

// 国内外 DNS 定义
var chinaDNS = ['223.5.5.5#DIRECT', '119.29.29.29#DIRECT'];
var foreignDNS = ['1.1.1.1#默认代理', 'https://dns.google/dns-query#默认代理'];
var defaultDNS = ['114.114.114.114#DIRECT', 'tls://223.5.5.5#DIRECT', 'https://1.12.12.12/dns-query#DIRECT'];
var proxyServerDNS = ['114.114.114.114#DIRECT', 'tls://223.5.5.5#DIRECT', 'https://doh.pub/dns-query#DIRECT'];

/**
 * hosts 匹配优先级：精确 > +. > . > *（同级按出现顺序）
 */
function hostSpecificity(pattern) {
  if (pattern.startsWith('+.')) return 2;
  if (pattern.startsWith('.')) return 1;
  if (pattern.includes('*')) return 0;
  return 3;
}

/**
 * 判断域名规则（精确/通配）是否匹配节点域名集合，忽略大小写
 */
function matchDomainPattern(pattern, domains) {
  pattern = pattern.toLowerCase();

  // 精确匹配
  if (!pattern.includes('*') && !pattern.startsWith('+.') && !pattern.startsWith('.')) {
    return typeof domains === 'string' ? domains.toLowerCase() === pattern : _toConsumableArray(domains).some(function (d) {
      return d.toLowerCase() === pattern;
    });
  }
  var domainList = typeof domains === 'string' ? [domains.toLowerCase()] : _toConsumableArray(domains).map(function (d) {
    return d.toLowerCase();
  });

  // +.example.com
  if (pattern.startsWith('+.')) {
    var suffix = pattern.slice(2);
    return domainList.some(function (domain) {
      return domain === suffix || domain.endsWith(".".concat(suffix));
    });
  }

  // .example.com
  if (pattern.startsWith('.')) {
    var _suffix = pattern.slice(1);
    return domainList.some(function (domain) {
      return domain !== _suffix && domain.endsWith(".".concat(_suffix));
    });
  }

  // *.example.com、example.*.com 等
  var patternParts = pattern.split('.');
  return domainList.some(function (domain) {
    var domainParts = domain.split('.');
    return patternParts.length === domainParts.length && patternParts.every(function (part, index) {
      return part === '*' || part === domainParts[index];
    });
  });
}

/**
 * 预编译节点域名集合，返回「规则模式 → 是否命中」的匹配函数。
 * 精确 / `+.` / `.` 三类模式查预建集合；通配模式按「段数 + 通配位之后的固定后缀」分组后逐段比对，
 * 避免每个模式都遍历一遍整个域名集合（节点多时由 O(模式 × 域名) 降为近似 O(模式)）
 */
function createDomainMatcher(domains) {
  var exact = new Set();
  var suffixes = new Set();
  var properSuffixes = new Set();
  var splitDomains = [];
  var _iterator6 = _createForOfIteratorHelper(domains),
    _step6;
  try {
    for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
      var raw = _step6.value;
      var domain = raw.toLowerCase();
      if (exact.has(domain)) continue;
      exact.add(domain);
      var parts = domain.split('.');
      splitDomains.push(parts);
      suffixes.add(domain);
      for (var i = 1; i < parts.length; i++) {
        var suffix = parts.slice(i).join('.');
        suffixes.add(suffix);
        properSuffixes.add(suffix);
      }
    }
  } catch (err) {
    _iterator6.e(err);
  } finally {
    _iterator6.f();
  }
  var wildcardIndex = null;
  var candidatesOf = function candidatesOf(key) {
    if (!wildcardIndex) {
      wildcardIndex = new Map();
      for (var _i2 = 0, _splitDomains = splitDomains; _i2 < _splitDomains.length; _i2++) {
        var parts = _splitDomains[_i2];
        for (var i = 0; i <= parts.length; i++) {
          var indexKey = "".concat(parts.length, ":").concat(parts.slice(i).join('.'));
          var list = wildcardIndex.get(indexKey);
          if (list) list.push(parts);else wildcardIndex.set(indexKey, [parts]);
        }
      }
    }
    return wildcardIndex.get(key) || [];
  };
  return function (rawPattern) {
    var pattern = String(rawPattern).toLowerCase();
    if (pattern.startsWith('+.')) return suffixes.has(pattern.slice(2));
    if (pattern.startsWith('.')) return properSuffixes.has(pattern.slice(1));
    if (!pattern.includes('*')) return exact.has(pattern);
    var patternParts = pattern.split('.');
    var key = "".concat(patternParts.length, ":").concat(patternParts.slice(patternParts.lastIndexOf('*') + 1).join('.'));
    return candidatesOf(key).some(function (parts) {
      return patternParts.every(function (part, index) {
        return part === '*' || part === parts[index];
      });
    });
  };
}

/**
 * 预编译 hosts 条目，返回「域名 → 命中条目」的查找函数。
 * 精确 / `+.` / `.` 三类按模式建索引，通配模式保底逐个比对；
 * 同类型命中时取 hosts 中靠前者，与「按优先级排序后线性查找」的结果保持一致。
 * 入参需已按 hostSpecificity 降序排列（同一键只保留最先出现的一条）
 */
function createHostFinder(hostEntries) {
  var exact = new Map();
  var plus = new Map();
  var dot = new Map();
  var wildcards = [];
  hostEntries.forEach(function (entry, index) {
    var pattern = entry[0].toLowerCase();
    var level = hostSpecificity(pattern);
    if (level === 0) {
      wildcards.push(entry);
      return;
    }
    var _ref4 = level === 3 ? [exact, pattern] : level === 2 ? [plus, pattern.slice(2)] : [dot, pattern.slice(1)],
      _ref5 = _slicedToArray(_ref4, 2),
      map = _ref5[0],
      key = _ref5[1];
    if (!map.has(key)) map.set(key, {
      entry: entry,
      index: index
    });
  });
  var firstOf = function firstOf(map, keys) {
    var found = null;
    var _iterator7 = _createForOfIteratorHelper(keys),
      _step7;
    try {
      for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
        var key = _step7.value;
        var item = map.get(key);
        if (item && (!found || item.index < found.index)) found = item;
      }
    } catch (err) {
      _iterator7.e(err);
    } finally {
      _iterator7.f();
    }
    return found === null || found === void 0 ? void 0 : found.entry;
  };
  return function (domain) {
    var _exact$get, _ref6, _firstOf;
    var exactEntry = (_exact$get = exact.get(domain)) === null || _exact$get === void 0 ? void 0 : _exact$get.entry;
    if (exactEntry) return exactEntry;
    var parts = domain.split('.');
    var suffixes = parts.map(function (_, i) {
      return parts.slice(i).join('.');
    });
    return (_ref6 = (_firstOf = firstOf(plus, suffixes)) !== null && _firstOf !== void 0 ? _firstOf : firstOf(dot, suffixes.slice(1))) !== null && _ref6 !== void 0 ? _ref6 : wildcards.find(function (_ref7) {
      var _ref8 = _slicedToArray(_ref7, 1),
        pattern = _ref8[0];
      return matchDomainPattern(pattern, domain);
    });
  };
}

/**
 * 根据订阅 hosts 映射改写节点 server，改写后无需再复制 hosts 进新配置。
 * 支持链式映射（如 a: b、b: c 时节点 a 改写为 c）；
 * 回环映射（a: b、b: a）由内核校验拒绝，此处仅以已访问集合防御性终止
 */
function applyHostsToProxies(proxies, hosts) {
  if (!hosts || _typeof(hosts) !== 'object') return proxies;
  var hostEntries = Object.entries(hosts).filter(function (_ref9) {
    var _ref0 = _slicedToArray(_ref9, 2),
      value = _ref0[1];
    return typeof value === 'string' && value.length > 0 || Array.isArray(value) && value.length > 0;
  }).sort(function (a, b) {
    return hostSpecificity(b[0]) - hostSpecificity(a[0]);
  });
  if (hostEntries.length === 0) return proxies;
  var targetOf = function targetOf(value) {
    if (Array.isArray(value)) value = value.find(function (v) {
      return typeof v === 'string' && v.length > 0;
    });
    return typeof value === 'string' && value.length > 0 ? value : null;
  };
  var findHost = createHostFinder(hostEntries);
  var resolveCache = new Map();
  var resolve = function resolve(server) {
    var cached = resolveCache.get(server);
    if (cached !== undefined) return cached;
    var seen = new Set();
    var current = server.toLowerCase();
    var result = server;
    while (!seen.has(current)) {
      seen.add(current);
      var entry = findHost(current);
      var target = entry && targetOf(entry[1]);
      if (!target) break;
      result = target;
      current = target.toLowerCase();
    }
    resolveCache.set(server, result);
    return result;
  };
  return proxies.map(function (proxy) {
    if (typeof proxy.server !== 'string') return proxy;
    var server = resolve(proxy.server);
    if (server === proxy.server) return proxy;
    return _objectSpread(_objectSpread({}, proxy), {}, {
      server: server
    });
  });
}

/**
 * 剥离 DNS 地址的 # 策略组后缀；
 * 参数包含 direct 或 直连 时，强制改为 #DIRECT
 */
function stripDnsSuffix(dns) {
  var str = String(dns);
  var hashIndex = str.indexOf('#');
  if (hashIndex === -1) return str;
  var prefix = str.slice(0, hashIndex).trim();
  var suffix = str.slice(hashIndex + 1).toLowerCase().trim();
  if (suffix.includes('direct') || suffix.includes('直连')) return prefix + '#DIRECT';
  return prefix;
}

/**
 * 判断节点 server 是否为 IP 地址（IPv4 / IPv6），用于从节点域名集合中排除 IP 类型的 server
 */
function isIpAddress(server) {
  return /^\d{1,3}(\.\d{1,3}){3}$/.test(server) || server.includes(':');
}

/**
 * 简化节点域名策略：将相同 DNS 的节点域名按后缀归类，至少三段的域名可合并为 . 后缀形式
 */
function simplifyDomainPolicy(policy) {
  var groups = new Map();
  for (var _i3 = 0, _Object$entries = Object.entries(policy); _i3 < _Object$entries.length; _i3++) {
    var _Object$entries$_i = _slicedToArray(_Object$entries[_i3], 2),
      domain = _Object$entries$_i[0],
      dns = _Object$entries$_i[1];
    var dnsKey = JSON.stringify(Array.isArray(dns) ? _toConsumableArray(dns).sort() : dns);
    if (domain.startsWith('+.') || domain.startsWith('.') || domain.includes('*')) {
      groups.set("keep:".concat(domain), [{
        domain: domain,
        dns: dns,
        dnsKey: dnsKey
      }]);
      continue;
    }
    var parts = domain.split('.');
    if (parts.length < 3) {
      groups.set("keep:".concat(domain), [{
        domain: domain,
        dns: dns,
        dnsKey: dnsKey
      }]);
      continue;
    }
    var suffix = parts.slice(-2).join('.');
    if (!groups.has(suffix)) {
      groups.set(suffix, []);
    }
    groups.get(suffix).push({
      domain: domain,
      dns: dns,
      dnsKey: dnsKey
    });
  }
  var result = {};
  var _iterator8 = _createForOfIteratorHelper(groups),
    _step8;
  try {
    var _loop = function _loop() {
      var _step8$value = _slicedToArray(_step8.value, 2),
        suffix = _step8$value[0],
        domains = _step8$value[1];
      var firstDnsKey = domains[0].dnsKey;
      var sameDns = domains.every(function (_ref1) {
        var dnsKey = _ref1.dnsKey;
        return dnsKey === firstDnsKey;
      });
      if (domains.length >= 2 && sameDns) {
        result[".".concat(suffix)] = domains[0].dns;
      } else {
        var _iterator9 = _createForOfIteratorHelper(domains),
          _step9;
        try {
          for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
            var _step9$value = _step9.value,
              _domain = _step9$value.domain,
              _dns = _step9$value.dns;
            result[_domain] = _dns;
          }
        } catch (err) {
          _iterator9.e(err);
        } finally {
          _iterator9.f();
        }
      }
    };
    for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
      _loop();
    }
  } catch (err) {
    _iterator8.e(err);
  } finally {
    _iterator8.f();
  }
  return result;
}

/**
 * IPv6 地址归一化：展开压缩写法、统一小写，便于等价比较（如 2A09:: 与 2a09:0:0:0:0:0:0:0）；
 * 非 IPv6 或非法写法原样返回
 */
function canonicalIp(ip) {
  if (typeof ip !== 'string' || !ip.includes(':')) return ip;
  var halves = ip.trim().toLowerCase().split('::');
  if (halves.length > 2) return ip;
  var head = halves[0] ? halves[0].split(':') : [];
  var tail = halves.length === 2 && halves[1] ? halves[1].split(':') : [];
  var fill = 8 - head.length - tail.length;
  if (halves.length === 2 ? fill < 1 : fill !== 0) return ip;
  var groups = [].concat(_toConsumableArray(head), _toConsumableArray(Array(halves.length === 2 ? fill : 0).fill('0')), _toConsumableArray(tail));
  if (!groups.every(function (group) {
    return /^[0-9a-f]{1,4}$/.test(group);
  })) return ip;
  var parts = groups.map(function (group) {
    return parseInt(group, 16).toString(16);
  });
  var bestStart = -1;
  var bestLength = 1;
  for (var i = 0; i < 8;) {
    if (parts[i] !== '0') {
      i++;
      continue;
    }
    var end = i;
    while (end < 8 && parts[end] === '0') end++;
    if (end - i > bestLength) {
      bestStart = i;
      bestLength = end - i;
    }
    i = end;
  }
  if (bestStart < 0) return parts.join(':');
  return "".concat(parts.slice(0, bestStart).join(':'), "::").concat(parts.slice(bestStart + bestLength).join(':'));
}

// 公共 DNS 名单拆成「IP 集合 + 域名关键字」：IP 精确比对（IPv6 归一化后），域名只匹配 host 部分
var commonDnsIps = new Set(commonDnsList.filter(function (dns) {
  return isIpAddress(dns);
}).map(function (dns) {
  return canonicalIp(dns);
}));
var commonDnsKeywords = commonDnsList.filter(function (dns) {
  return !isIpAddress(dns);
});

/**
 * 统一 DNS 列表写法：数组原样、单值包成数组、空值忽略，并剔除空白项
 */
function toDnsList(raw) {
  return (Array.isArray(raw) ? raw : raw === undefined || raw === null ? [] : [raw]).filter(function (dns) {
    return String(dns !== null && dns !== void 0 ? dns : '').trim() !== '';
  });
}

/**
 * 解析 DNS 地址的 host 与端口，兼容 scheme / userinfo / 方括号 IPv6 / 端口 / 路径 / 查询，
 * 并忽略 #策略组后缀；未写端口时统一按 53 处理
 */
function parseDnsAddress(dns) {
  var value = String(dns !== null && dns !== void 0 ? dns : '').trim().toLowerCase().split('#', 1)[0].trim();
  if (value.length === 0) return {
    host: '',
    port: ''
  };
  var schemeMatch = value.match(/^([a-z][a-z0-9+.-]*):\/\//);
  var rest = (schemeMatch ? value.slice(schemeMatch[0].length) : value).split(/[/?]/, 1)[0];
  rest = rest.slice(rest.lastIndexOf('@') + 1);
  if (rest.length === 0) return {
    host: '',
    port: ''
  };
  var bracketed = rest.match(/^\[([^\]]*)\](?::(\d+))?$/);
  if (bracketed) return {
    host: canonicalIp(bracketed[1]),
    port: bracketed[2] || '53'
  };
  if (rest.indexOf(':') === rest.lastIndexOf(':')) {
    var _rest$split = rest.split(':'),
      _rest$split2 = _slicedToArray(_rest$split, 2),
      host = _rest$split2[0],
      port = _rest$split2[1];
    return {
      host: canonicalIp(host),
      port: port || '53'
    };
  }
  return {
    host: canonicalIp(rest),
    port: '53'
  };
}

/**
 * 解析 listen 值（如 127.0.0.1:7874、[::1]:7874），返回归一化后的 { host, port }
 */
function parseListenValue(listenValue) {
  var _ref10, _match$, _match$2;
  if (typeof listenValue !== 'string') return {
    host: '',
    port: ''
  };
  var value = listenValue.trim().toLowerCase();
  if (value.length === 0) return {
    host: '',
    port: ''
  };
  var match = value.match(/^(?:\[([^\]]*)\]|([^:\]]*))(?::(\d+))?$/);
  if (!match) return {
    host: '',
    port: ''
  };
  return {
    host: canonicalIp(((_ref10 = (_match$ = match[1]) !== null && _match$ !== void 0 ? _match$ : match[2]) !== null && _ref10 !== void 0 ? _ref10 : '').trim()),
    port: (_match$2 = match[3]) !== null && _match$2 !== void 0 ? _match$2 : ''
  };
}

/**
 * 回环地址：127.0.0.0/8、::1、::ffff:127.0.0.1、localhost
 */
function isLoopbackHost(host) {
  return host === 'localhost' || host === '::1' || host === '::ffff:127.0.0.1' || /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(host);
}

/**
 * 判断已解析的 DNS 目标是否指向本地 listen 监听：
 * 1. listen 必须写成 host:port，未写端口时一律不判定为本地监听；
 * 2. DNS 端口需与 listen 端口一致（DNS 未写端口时按 53）；
 * 3. host 与 listen 的 host 相同；或 DNS 为回环地址且 listen 为通配（0.0.0.0 / ::）或回环地址。
 */
function isLocalListenTarget(target, listen) {
  if (!listen || listen.port.length === 0) return false;
  if (target.host.length === 0 || target.port !== listen.port) return false;
  if (target.host === listen.host) return true;
  var listenHost = listen.host;
  return isLoopbackHost(target.host) && (listenHost.length === 0 || listenHost === '0.0.0.0' || listenHost === '::' || isLoopbackHost(listenHost));
}

/**
 * 判断单个 DNS 是否指向本地 listen 监听（解析后复用 isLocalListenTarget）
 */
function isLocalListenDns(dns, listen) {
  if (dns == null) return false;
  return isLocalListenTarget(parseDnsAddress(dns), listen);
}

/**
 * 判断 policy 条目的 DNS 是否为「有且仅有一条且指向本地监听」，用于改写判定
 */
function isSingleLocalListenDns(dnsValue, listen) {
  var dnsList = toDnsList(dnsValue);
  return dnsList.length === 1 && isLocalListenDns(dnsList[0], listen);
}

/**
 * 构建 DNS 与 hosts：保留私有 DNS、节点域名 policy/fake-ip-filter，并按 hosts 改写节点 server
 * hosts 改写条件（满足任意一个即可）：
 * 1. proxy-server-nameserver 不存在或为空
 * 2. proxy-server-nameserver 有且仅有一个 DNS，且该 DNS 指向本地监听（listen 需写出端口且端口一致；
 *    host 相同，或 DNS 为回环地址且 listen 为通配 0.0.0.0 / :: 或回环地址）
 * 3. 节点域名的 policy 条目有且仅有一条 DNS，且该 DNS 指向本地监听
 */
function buildDnsAndHostsConfig(config, filteredProxies) {
  var minimalModeEnabled = ruleOptionsEnable.极简国内外分流模式;
  var originalDnsConfig = config.dns || {};
  var listen = parseListenValue(originalDnsConfig['listen']);
  var proxyServerNameservers = toDnsList(originalDnsConfig['proxy-server-nameserver']);
  var policyEntries = Object.entries(_objectSpread(_objectSpread({}, originalDnsConfig['nameserver-policy']), originalDnsConfig['proxy-server-nameserver-policy']));
  var originalProxyDomains = new Set(filteredProxies.filter(function (proxy) {
    return typeof proxy.server === 'string';
  }).map(function (proxy) {
    return proxy.server.toLowerCase();
  }).filter(function (server) {
    return !isIpAddress(server);
  }));
  var isOriginalProxyDomain = createDomainMatcher(originalProxyDomains);
  var shouldRewriteByPsn = proxyServerNameservers.length === 1 && isLocalListenDns(proxyServerNameservers[0], listen);
  var shouldRewriteByPolicy = policyEntries.some(function (_ref11) {
    var _ref12 = _slicedToArray(_ref11, 2),
      domain = _ref12[0],
      dns = _ref12[1];
    return isOriginalProxyDomain(domain) && isSingleLocalListenDns(dns, listen);
  });
  var shouldRewriteByHosts = proxyServerNameservers.length === 0 || shouldRewriteByPsn || shouldRewriteByPolicy;
  var mappedProxies = shouldRewriteByHosts ? applyHostsToProxies(filteredProxies, config.hosts) : filteredProxies;
  var proxyDomains = new Set(mappedProxies.filter(function (proxy) {
    return typeof proxy.server === 'string';
  }).map(function (proxy) {
    return proxy.server.toLowerCase();
  }).filter(function (server) {
    return !isIpAddress(server);
  }));
  var matchProxyDomain = createDomainMatcher(proxyDomains);
  var isCommonDns = function isCommonDns(dns) {
    var value = String(dns !== null && dns !== void 0 ? dns : '').trim().toLowerCase();
    if (value.length === 0) return false;
    if (value === 'system' || value === 'system://') return true;
    var target = parseDnsAddress(value);
    if (isLocalListenTarget(target, listen)) return true;
    return target.host.length > 0 && (commonDnsIps.has(target.host) || commonDnsKeywords.some(function (keyword) {
      return target.host.includes(keyword);
    }));
  };
  var privateDNS = _toConsumableArray(new Set([].concat(_toConsumableArray(toDnsList(originalDnsConfig['nameserver'])), _toConsumableArray(proxyServerNameservers)).map(stripDnsSuffix).filter(function (dns) {
    return dns.length > 0 && !isCommonDns(dns);
  })));
  var nodeDomainPolicies = {};
  for (var _i4 = 0, _policyEntries = policyEntries; _i4 < _policyEntries.length; _i4++) {
    var _policyEntries$_i = _slicedToArray(_policyEntries[_i4], 2),
      domain = _policyEntries$_i[0],
      _dns2 = _policyEntries$_i[1];
    if (!matchProxyDomain(domain) || _dns2 == null) continue;
    var dnsList = toDnsList(_dns2).map(stripDnsSuffix).filter(function (item) {
      return item.length > 0;
    });
    if (dnsList.length === 0 || dnsList.some(function (item) {
      return isLocalListenDns(item, listen);
    })) continue;
    nodeDomainPolicies[domain] = Array.isArray(_dns2) ? dnsList : dnsList[0];
  }
  if (privateDNS.length > 0) {
    var coveredPatterns = Object.keys(nodeDomainPolicies);
    var _iterator0 = _createForOfIteratorHelper(proxyDomains),
      _step0;
    try {
      var _loop2 = function _loop2() {
        var domain = _step0.value;
        if (!coveredPatterns.some(function (pattern) {
          return matchDomainPattern(pattern, domain);
        })) {
          nodeDomainPolicies[domain] = privateDNS;
        }
      };
      for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
        _loop2();
      }
    } catch (err) {
      _iterator0.e(err);
    } finally {
      _iterator0.f();
    }
  }
  var matchedPolicyDomains = Object.keys(nodeDomainPolicies);
  var proxyServerPolicy = proxyDomains.size === matchedPolicyDomains.length && matchedPolicyDomains.every(function (domain) {
    return proxyDomains.has(domain.toLowerCase());
  }) ? simplifyDomainPolicy(nodeDomainPolicies) : nodeDomainPolicies;
  var originalFakeIpFilter = originalDnsConfig['fake-ip-filter'] || [];
  var proxyFakeIpFilter = originalFakeIpFilter.filter(function (pattern) {
    return matchProxyDomain(pattern);
  });
  var dns = _objectSpread(_objectSpread({
    enable: true,
    ipv6: true,
    'use-hosts': true,
    'cache-algorithm': 'arc',
    'use-system-hosts': true,
    'enhanced-mode': 'fake-ip',
    'fake-ip-range': '198.18.0.1/15',
    'fake-ip-range6': '2001:2::1/48',
    'fake-ip-filter': ['rule-set:private', 'rule-set:fakeip_filter', 'rule-set:cn'].concat(_toConsumableArray(minimalModeEnabled ? [] : ruleOptionsEnable['FCM'] ? ['rule-set:googlefcm'] : []), _toConsumableArray(proxyFakeIpFilter)),
    'default-nameserver': defaultDNS,
    'proxy-server-nameserver': proxyServerDNS
  }, Object.keys(proxyServerPolicy).length > 0 && {
    'proxy-server-nameserver-policy': proxyServerPolicy
  }), {}, {
    nameserver: foreignDNS,
    'nameserver-policy': {
      '*': 'system',
      'rule-set:private': 'system',
      'rule-set:douyin': ['180.184.1.1#DIRECT', '180.184.2.2#DIRECT'],
      'rule-set:cn': chinaDNS
    },
    'direct-nameserver': chinaDNS,
    'direct-nameserver-follow-policy': true
  });
  var hosts = {
    'doh.pub': ['1.12.12.12', '120.53.53.53'],
    'dns.google': ['8.8.8.8', '8.8.4.4'],
    // 解决谷歌商店无法下载的问题
    'services.googleapis.cn': 'services.googleapis.com',
    // 屏蔽哔哩哔哩PCDN，解决访问视频/直播卡顿问题
    '+.mcdn.bilivideo.com': ['0.0.0.0'],
    '+.mcdn.bilivideo.cn': ['0.0.0.0'],
    '+.edge.mountaintoys.cn': ['0.0.0.0'],
    '+.h2.smtcdns.net': ['0.0.0.0']
  };
  return {
    dns: dns,
    hosts: hosts,
    proxies: mappedProxies
  };
}

// --- 主入口 ---

/**
 * 主入口：覆写机场订阅配置，生成完整 mihomo 配置
 */
function main(config) {
  var newConfig = {};
  var filteredProxies = filterAndNormalizeProxies(config);
  var _buildCustomizeGroups = buildCustomizeGroups(filteredProxies),
    customProxies = _buildCustomizeGroups.customProxies,
    customProxyNames = _buildCustomizeGroups.customProxyNames,
    customGroup = _buildCustomizeGroups.customGroup;
  var generatedRegionGroups = ruleOptionsEnable.极简国内外分流模式 ? [] : buildRegionGroups(filteredProxies, customProxies);
  var _buildFunctionalGroup = buildFunctionalGroups(filteredProxies, generatedRegionGroups, {
      customProxyNames: customProxyNames,
      customGroup: customGroup
    }),
    globalGroup = _buildFunctionalGroup.globalGroup,
    functionalGroups = _buildFunctionalGroup.functionalGroups,
    functionalRules = _buildFunctionalGroup.functionalRules,
    functionalIpRules = _buildFunctionalGroup.functionalIpRules,
    priorityRules = _buildFunctionalGroup.priorityRules,
    finalRuleProviders = _buildFunctionalGroup.finalRuleProviders,
    chainGroup = _buildFunctionalGroup.chainGroup,
    directGroup = _buildFunctionalGroup.directGroup;
  var _buildDnsAndHostsConf = buildDnsAndHostsConfig(config, filteredProxies),
    dns = _buildDnsAndHostsConf.dns,
    hosts = _buildDnsAndHostsConf.hosts,
    mappedProxies = _buildDnsAndHostsConf.proxies;
  newConfig['dns'] = dns;
  newConfig['hosts'] = hosts;
  newConfig['rules'] = [].concat(_toConsumableArray(priorityRules), _toConsumableArray(prefixRules), _toConsumableArray(ruleOptionsEnable.屏蔽代理QUIC流量 ? blockForeignQuic : []), _toConsumableArray(functionalRules), ['RULE-SET,geolocation-!cn,默认代理', 'RULE-SET,cn_ip,直连', 'RULE-SET,private_ip,DIRECT'], _toConsumableArray(functionalIpRules), ["MATCH,".concat(ruleOptionsEnable.极简国内外分流模式 ? '默认代理' : '漏网之鱼'), 'NETWORK,UDP,REJECT']);
  newConfig['mixed-port'] = 7890;
  newConfig['allow-lan'] = true;
  newConfig['ipv6'] = true;
  newConfig['mode'] = 'rule';
  newConfig['log-level'] = 'info';
  newConfig['bind-address'] = '*';
  newConfig['unified-delay'] = true;
  newConfig['tcp-concurrent'] = true;
  newConfig['keep-alive-interval'] = 60;
  newConfig['find-process-mode'] = 'strict';
  newConfig['external-controller'] = '127.0.0.1:9090';
  // FlClash 适配：去掉 external-ui / external-ui-url（App 自带面板；
  // 留着会让核心在手机上下载 zashboard 的 dist.zip，白白占存储）。

  newConfig['profile'] = {
    'store-selected': true,
    'store-fake-ip': true
  };
  newConfig['ntp'] = {
    enable: true,
    'write-to-system': false,
    server: 'ntp.aliyun.com',
    port: 123,
    interval: 360
  };

  // FlClash 适配：去掉整个 tun 覆写。原 stack: 'mips' 在 mihomo/Concord 里都不合法；
  // App 会在脚本跑完后用自己的 patch 配置重建 tun（iOS 扩展的 TUN 由 App 接管）。
  newConfig['proxies'] = [].concat(_toConsumableArray(mappedProxies), _toConsumableArray(customProxies), directProxies);
  newConfig['proxy-groups'] = [globalGroup].concat(_toConsumableArray(functionalGroups), _toConsumableArray(customGroup ? [customGroup] : []), _toConsumableArray(chainGroup ? [chainGroup] : []), [directGroup], _toConsumableArray(generatedRegionGroups));
  newConfig['rule-providers'] = finalRuleProviders;

  // FlClash 适配：保留输入配置的 proxy-providers（订阅节点就靠它；
  // App 合并时同名以这里为准，不会重复报错）。
  if (config['proxy-providers'] && Object.keys(config['proxy-providers']).length > 0) {
    newConfig['proxy-providers'] = config['proxy-providers'];
  }
  return newConfig;
}
