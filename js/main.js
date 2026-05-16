/**
 * main.js - 个人网站交互脚本
 */

document.addEventListener("DOMContentLoaded", () => {

  /* ---- 移动端菜单切换 ---- */
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });

    // 点击导航链接后自动关闭菜单
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
      });
    });
  }

  /* ---- 滚动时导航栏阴影效果 ---- */
  const navbar = document.querySelector(".navbar");
  let lastScroll = 0;

  window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 50) {
      navbar.style.boxShadow = "0 2px 16px rgba(0,0,0,.4)";
    } else {
      navbar.style.boxShadow = "none";
    }
    lastScroll = currentScroll;
  });

  /* ---- 淡入动画（Intersection Observer） ---- */
  const animateElements = document.querySelectorAll(
    ".section-title, .skill-category, .project-card, .contact-item, .about-card, .about-info"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    animateElements.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(24px)";
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(el);
    });
  } else {
    // 降级：不支持 IntersectionObserver 时直接显示
    animateElements.forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    });
  }
});
