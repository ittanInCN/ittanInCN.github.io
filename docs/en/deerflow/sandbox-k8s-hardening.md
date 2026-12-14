# DeerFlow Sandboxes: K8s Warm Pools & Zero-Trust Egress

Maintain `N` pre-warmed unprivileged pods on **gVisor / Kata** runtimes to claim sandboxes in `<400ms`, mount tenant volumes on claim, and destroy pods unconditionally on teardown.

Block all east-west traffic via NetworkPolicy and force egress through an audited proxy blocking RFC 1918 CIDRs, `169.254.169.254`, and K8s APIs:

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
