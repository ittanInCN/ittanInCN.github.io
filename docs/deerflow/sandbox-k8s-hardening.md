# DeerFlow 沙箱层改造：K8s 预热池与零信任出口

## K8s 预热池（<400ms 分配）

按需拉起带 Python/Node/数据科学依赖的 Pod 冷启动要 8~15 秒。重写 K8s Provisioner 加一层常驻预热池：
- 后台维持 `N` 个空闲无特权 Pod，底层用 **gVisor / Kata** 做内核隔离。
- 新会话到来直接原子认领空闲 Pod（<400ms），挂上租户隔离卷，后台异步补池。
- 会话结束直接销毁 Pod 不复用，避免跨租户临时文件残留。

## 零信任 NetworkPolicy

封死沙箱命名空间所有东西向流量，只放行到统一出口代理：

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: sandbox-zero-trust-egress
  namespace: agent-sandboxes
spec:
  podSelector: {}
  policyTypes: ["Ingress", "Egress"]
  ingress: []
  egress:
    - to:
        - namespaceSelector:
            matchLabels:
              name: egress-proxy
      ports:
        - protocol: TCP
          port: 3128
```

出口代理层封禁 RFC 1918 内网段、`169.254.169.254` 云元数据与 K8s API，按租户做域名黑白名单与限速；Pod 配 `readOnlyRootFilesystem: true`、`runAsNonRoot: true` 和 `pids.max: 256`。
