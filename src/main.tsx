import "./index.css";
import "./site";

// Ilha React: o balcão (React + motion) só é baixado quando a seção se aproxima
// da tela, e só serve a primeira xícara quando o palco está visível.
const host = document.getElementById("bar-menu");
if (host) {
  let loading: Promise<typeof import("./bar")> | null = null;
  const load = () => (loading ??= import("./bar"));

  if ("IntersectionObserver" in window) {
    const prefetch = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          prefetch.disconnect();
          void load();
        }
      },
      { rootMargin: "600px 0px" },
    );
    const show = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          show.disconnect();
          void load().then(({ mountBar }) => mountBar(host));
        }
      },
      { threshold: 0.25 },
    );
    prefetch.observe(host);
    show.observe(host);
  } else {
    void load().then(({ mountBar }) => mountBar(host));
  }
}
