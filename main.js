"use strict";

const header = document.querySelector("#site-header");
const menuToggle = document.querySelector(".menu-toggle");
const headerMenu = document.querySelector("#header-menu");

if (header && menuToggle && headerMenu) {
  const mobileMedia = window.matchMedia("(max-width: 1050px)");

  function isMenuOpen() {
    return menuToggle.getAttribute("aria-expanded") === "true";
  }

  function setMenuOpen(open, returnFocus = false) {
    const shouldOpen = mobileMedia.matches && open;

    menuToggle.setAttribute("aria-expanded", String(shouldOpen));

    menuToggle.setAttribute(
      "aria-label",
      shouldOpen ? "بستن منوی اصلی" : "باز کردن منوی اصلی"
    );

    header.classList.toggle("is-menu-open", shouldOpen);

    headerMenu.hidden = mobileMedia.matches && !shouldOpen;

    if (returnFocus && mobileMedia.matches) {
      menuToggle.focus();
    }
  }

  function syncMenuWithViewport() {
    const activeElement = document.activeElement;
    const focusWasInMenu = headerMenu.contains(activeElement);
    const focusWasOnToggle = activeElement === menuToggle;

    menuToggle.hidden = !mobileMedia.matches;
    setMenuOpen(false);

    if (mobileMedia.matches && focusWasInMenu) {
      menuToggle.focus();
    } else if (!mobileMedia.matches && focusWasOnToggle) {
      headerMenu.querySelector("a")?.focus();
    }
  }

  menuToggle.addEventListener("click", () => {
    setMenuOpen(!isMenuOpen());
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMenuOpen()) {
      setMenuOpen(false, true);
    }
  });

  document.addEventListener("click", (event) => {
    if (isMenuOpen() && !header.contains(event.target)) {
      const focusWasInMenu = headerMenu.contains(document.activeElement);
      setMenuOpen(false, focusWasInMenu);
    }
  });

  header.addEventListener("focusout", (event) => {
    if (
      isMenuOpen() &&
      event.relatedTarget &&
      !header.contains(event.relatedTarget)
    ) {
      setMenuOpen(false);
    }
  });

  headerMenu.addEventListener("click", (event) => {
    const link = event.target.closest("a");

    if (!link || !mobileMedia.matches) {
      return;
    }

    setMenuOpen(false, true);

    const href = link.getAttribute("href");

    if (href?.startsWith("#")) {
      const target = document.getElementById(href.slice(1));

      if (target) {
        if (!target.hasAttribute("tabindex")) {
          target.setAttribute("tabindex", "-1");
        }

        target.focus({ preventScroll: true });
      }
    }
  });

  mobileMedia.addEventListener("change", syncMenuWithViewport);

  header.classList.add("is-enhanced");
  syncMenuWithViewport();

  function updateHeaderShadow() {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  window.addEventListener("scroll", updateHeaderShadow, { passive: true });
  updateHeaderShadow();
}























{
  const browser = document.querySelector("#services-browser");
  const tabsContainer = document.querySelector("#services-tabs");
  const panelsContainer = document.querySelector("#services-panels");

  if (browser && tabsContainer && panelsContainer) {
    const serviceCategories = [
      {
        id: "insurance",
        title: "بیمه و تأمین اجتماعی",
        icon: "shield",
        services: [
          {
            title: "بررسی تکالیف بیمه‌ای",
            description:
              "شناخت تعهدات بیمه‌ای کسب‌وکار و بررسی مدارک و اقدامات موردنیاز.",
          },
          {
            title: "رسیدگی به پرونده بیمه",
            description:
              "بررسی وضعیت پرونده، مستندات موجود و مسیر پیگیری موضوع.",
          },
          {
            title: "مشاوره قراردادهای پیمانکاری",
            description:
              "بررسی نکات بیمه‌ای قراردادها و موضوعات مرتبط با مفاصاحساب.",
          },
        ],
      },
      {
        id: "tax",
        title: "امور مالیاتی",
        icon: "calculator",
        services: [
          {
            title: "اظهارنامه و تکالیف مالیاتی",
            description:
              "بررسی تکالیف مرتبط با فعالیت شما و مدارک لازم برای انجام آن‌ها.",
          },
          {
            title: "سامانه مؤدیان",
            description:
              "راهنمایی درباره الزامات صورتحساب الکترونیکی و موضوعات سامانه مؤدیان.",
          },
          {
            title: "بررسی پرونده مالیاتی",
            description:
              "مطالعه مستندات پرونده و بررسی مسیر پاسخ‌گویی یا اعتراض.",
          },
        ],
      },
      {
        id: "audit",
        title: "حسابداری و حسابرسی",
        icon: "chart",
        services: [
          {
            title: "سامان‌دهی اسناد مالی",
            description:
              "بررسی شیوه ثبت و نگهداری اسناد برای دسترسی منظم‌تر به اطلاعات مالی.",
          },
          {
            title: "آمادگی برای حسابرسی",
            description:
              "شناسایی مدارک موردنیاز و بررسی اولیه نواقص پیش از رسیدگی.",
          },
          {
            title: "بررسی کنترل‌های داخلی",
            description:
              "مرور فرایندهای مالی و شناسایی نقاط نیازمند اصلاح یا کنترل بیشتر.",
          },
        ],
      },
      {
        id: "legal",
        title: "امور حقوقی",
        icon: "scales",
        services: [
          {
            title: "بررسی قراردادها",
            description:
              "مرور تعهدات طرفین و شناسایی بندهای نیازمند بررسی تخصصی.",
          },
          {
            title: "روابط کار",
            description:
              "بررسی مسائل قراردادی و تعهدات مرتبط با کارفرما و نیروی انسانی.",
          },
          {
            title: "مشاوره حقوقی کسب‌وکار",
            description:
              "شناخت مسئله حقوقی و بررسی گزینه‌های متناسب با شرایط کسب‌وکار.",
          },
        ],
      },
      {
        id: "registration",
        title: "ثبت و تغییرات شرکت",
        icon: "building",
        services: [
          {
            title: "راهنمایی ثبت شرکت",
            description:
              "بررسی نوع فعالیت، ساختار پیشنهادی و مدارک موردنیاز ثبت.",
          },
          {
            title: "تغییرات شرکت",
            description:
              "بررسی موضوع تغییرات و الزامات مرتبط با صورت‌جلسه‌ها و ثبت آن‌ها.",
          },
          {
            title: "بررسی مدارک ثبتی",
            description:
              "مرور اسناد شرکت و شناسایی نواقص یا موارد نیازمند به‌روزرسانی.",
          },
        ],
      },
      {
        id: "consulting",
        title: "مشاوره کسب‌وکار",
        icon: "compass",
        services: [
          {
            title: "ارزیابی نیازهای تخصصی",
            description:
              "مرور وضعیت فعلی و مشخص‌کردن حوزه‌هایی که به بررسی تخصصی نیاز دارند.",
          },
          {
            title: "برنامه‌ریزی تکالیف",
            description:
              "دسته‌بندی اقدامات و زمان‌بندی پیگیری تعهدات کسب‌وکار.",
          },
          {
            title: "بهبود فرایندهای اجرایی",
            description:
              "بررسی روندهای موجود و پیشنهاد مسیر روشن‌تر برای انجام امور.",
          },
        ],
      },
    ];

    const iconPaths = {
      shield:
        '<path d="M12 3L20 6V11C20 16 16.5 19.5 12 21C7.5 19.5 4 16 4 11V6L12 3Z"/><path d="M8.5 12L11 14.5L15.5 10"/>',

      calculator:
        '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7H16M8 11H10M14 11H16M8 15H10M14 15H16M8 18H10M14 18H16"/>',

      chart:
        '<path d="M4 3V20H21M9 15V10M14 15V6M19 15V9"/>',

      scales:
        '<path d="M12 3V20M7 21H17M5 7H19M5 7L2 14H8L5 7ZM19 7L16 14H22L19 7Z"/>',

      building:
        '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7H10M14 7H15M9 11H10M14 11H15M10 21V16H14V21"/>',

      compass:
        '<circle cx="12" cy="12" r="9"/><path d="M16 8L14 14L8 16L10 10L16 8Z"/>',

      arrow:
        '<path d="M19 12H5M11 6L5 12L11 18"/>',
    };

    function createIcon(name, size = 24) {
      const svg = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "svg"
      );

      svg.setAttribute("width", String(size));
      svg.setAttribute("height", String(size));
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "1.7");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");

      svg.innerHTML = iconPaths[name] || iconPaths.shield;

      return svg;
    }

    function createElement(tag, className, text) {
      const element = document.createElement(tag);

      if (className) {
        element.className = className;
      }

      if (text !== undefined) {
        element.textContent = text;
      }

      return element;
    }

    function createServiceCard(service, iconName) {
      const card = createElement("article", "service-card");

      const icon = createElement("span", "service-card-icon");
      icon.append(createIcon(iconName));

      const title = createElement("h4", "", service.title);
      const description = createElement("p", "", service.description);

      const link = createElement(
        "a",
        "service-card-link",
        "درخواست مشاوره"
      );

      link.href = "#contact";
      link.dataset.service = service.title;


      link.setAttribute(
        "aria-label",
        `درخواست مشاوره درباره ${service.title}`
      );

      link.append(createIcon("arrow", 18));
      card.append(icon, title, description, link);

      return card;
    }

    const tabs = [];
    const panels = [];
    const numberFormatter = new Intl.NumberFormat("fa-IR");

    const tabsFragment = document.createDocumentFragment();
    const panelsFragment = document.createDocumentFragment();

    serviceCategories.forEach((category, index) => {
      const tabId = `service-tab-${category.id}`;
      const panelId = `service-panel-${category.id}`;
      const isFirst = index === 0;

      const tab = createElement("button", "services-tab");
      tab.type = "button";
      tab.id = tabId;
      tab.tabIndex = isFirst ? 0 : -1;

      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panelId);
      tab.setAttribute("aria-selected", String(isFirst));

      tab.append(
        createIcon(category.icon),
        createElement("span", "", category.title)
      );

      const panel = createElement("div", "services-panel");
      panel.id = panelId;
      panel.hidden = !isFirst;
      panel.tabIndex = 0;

      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tabId);

      const heading = createElement("div", "services-panel-heading");

      heading.append(
        createElement("h3", "services-panel-title", category.title),
        createElement(
          "span",
          "services-panel-count",
          `${numberFormatter.format(category.services.length)} خدمت`
        )
      );

      const grid = createElement("div", "services-grid");

      category.services.forEach((service) => {
        grid.append(createServiceCard(service, category.icon));
      });

      panel.append(heading, grid);

      tabs.push(tab);
      panels.push(panel);

      tabsFragment.append(tab);
      panelsFragment.append(panel);
    });

    tabsContainer.append(tabsFragment);
    panelsContainer.append(panelsFragment);

    function activateTab(index) {
      tabs.forEach((tab, tabIndex) => {
        const isSelected = tabIndex === index;

        tab.setAttribute("aria-selected", String(isSelected));
        tab.tabIndex = isSelected ? 0 : -1;
        panels[tabIndex].hidden = !isSelected;
      });
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        activateTab(index);
      });

      tab.addEventListener("keydown", (event) => {
        let nextIndex = index;

        switch (event.key) {
          case "ArrowLeft":
            nextIndex = (index + 1) % tabs.length;
            break;

          case "ArrowRight":
            nextIndex = (index - 1 + tabs.length) % tabs.length;
            break;

          case "Home":
            nextIndex = 0;
            break;

          case "End":
            nextIndex = tabs.length - 1;
            break;

          default:
            return;
        }

        event.preventDefault();

        activateTab(nextIndex);
        tabs[nextIndex].focus();
      });
    });

    browser.hidden = false;
  }
}






















{
  const form = document.querySelector("#consultation-form");

  if (form) {
    const nameInput = form.querySelector("#contact-name");
    const phoneInput = form.querySelector("#contact-phone");
    const serviceInput = form.querySelector("#contact-service");
    const messageInput = form.querySelector("#contact-message");
    const submitButton = form.querySelector("#contact-submit");

    const result = document.querySelector("#contact-result");
    const resultTitle = document.querySelector("#contact-result-title");
    const resultText = document.querySelector("#contact-result-text");
    const copyButton = document.querySelector("#contact-copy");
    const status = document.querySelector("#contact-status");

    const fields = [
      nameInput,
      phoneInput,
      serviceInput,
      messageInput,
    ];

    function normalizePhone(value) {
      let phone = value
        .replace(/[۰-۹]/g, (digit) => {
          return String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit));
        })
        .replace(/[٠-٩]/g, (digit) => {
          return String("٠١٢٣٤٥٦٧٨٩".indexOf(digit));
        })
        .replace(/[\s()\-]/g, "");

      if (phone.startsWith("+98")) {
        phone = `0${phone.slice(3)}`;
      } else if (phone.startsWith("0098")) {
        phone = `0${phone.slice(4)}`;
      }

      return phone;
    }

    function invalidatePreview() {
      result.hidden = true;
      resultText.value = "";
      status.textContent = "";
    }

    fields.forEach((field) => {
      field.addEventListener("input", () => {
        field.setCustomValidity("");
        field.removeAttribute("aria-invalid");
        invalidatePreview();
      });
    });

    form.addEventListener(
      "invalid",
      (event) => {
        event.target.setAttribute("aria-invalid", "true");
      },
      true
    );

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      invalidatePreview();

      fields.forEach((field) => {
        field.setCustomValidity("");
        field.removeAttribute("aria-invalid");
      });

      const fullName = nameInput.value.trim();
      const phone = normalizePhone(phoneInput.value);
      const service = serviceInput.value.trim();
      const message = messageInput.value.trim();

      if (fullName.length < 2) {
        nameInput.setCustomValidity(
          "لطفاً نام خود را با حداقل دو نویسه وارد کنید."
        );
      }

      if (!/^09\d{9}$/.test(phone)) {
        phoneInput.setCustomValidity(
          "شماره موبایل ایران را با ۰۹ یا پیش‌شماره ۹۸+ وارد کنید."
        );
      }

      if (message.length < 20) {
        messageInput.setCustomValidity(
          "لطفاً مسئله را با حداقل ۲۰ نویسه توضیح دهید."
        );
      }

      if (!form.reportValidity()) {
        return;
      }

      phoneInput.value = phone;

      resultText.value = [
        "درخواست مشاوره",
        "",
        `نام: ${fullName}`,
        `شماره تماس: ${phone}`,
        `خدمت موردنظر: ${service || "نیازمند راهنمایی برای انتخاب خدمت"}`,
        "",
        "شرح مسئله:",
        message,
      ].join("\n");

      result.hidden = false;
      resultTitle.focus();
    });

    copyButton.addEventListener("click", async () => {
      const text = resultText.value;

      if (!text) {
        return;
      }

      status.textContent = "";
      copyButton.disabled = true;

      try {
        if (!window.isSecureContext || !navigator.clipboard?.writeText) {
          throw new Error("Clipboard unavailable");
        }

        await navigator.clipboard.writeText(text);

        status.textContent =
          "متن کپی شد. درخواست هنوز از طریق سایت ارسال نشده است.";
      } catch {
        resultText.focus();
        resultText.select();

        status.textContent =
          "کپی خودکار در دسترس نیست؛ متن را با گزینه کپی دستگاه یا Ctrl+C کپی کنید.";
      } finally {
        copyButton.disabled = false;
      }
    });

    document.querySelectorAll("a[data-service]").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (
          event.defaultPrevented ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }

        serviceInput.value = link.dataset.service;
        serviceInput.dispatchEvent(new Event("input", { bubbles: true }));

      });
    });

    submitButton.disabled = false;
  }
}
