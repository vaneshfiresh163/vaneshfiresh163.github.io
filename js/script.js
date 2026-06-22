document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const burger = document.querySelector(".header__burger");
  const mobileMenu = document.querySelector(".mobile-menu");

  const setMenuState = (open) => {
    if (!burger || !mobileMenu) return;
    burger.setAttribute("aria-expanded", String(open));
    mobileMenu.setAttribute("aria-hidden", String(!open));
    mobileMenu.classList.toggle("is-open", open);
  };

  burger?.addEventListener("click", () => {
    setMenuState(!mobileMenu.classList.contains("is-open"));
  });

  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  document.querySelectorAll("[data-show-more]").forEach((button) => {
    button.addEventListener("click", () => {
      const section = button.closest("section");
      const hiddenCards = [...section.querySelectorAll(".is-extra:not(.is-visible)")].slice(0, 3);
      hiddenCards.forEach((card) => card.classList.add("is-visible"));

      if (!section.querySelector(".is-extra:not(.is-visible)")) {
        button.classList.add("is-complete");
        button.firstChild.textContent = section.classList.contains("promotions") ? "Все акции показаны " : "Все фильмы показаны ";
      }
    });
  });

  const promoInfo = {
    student: ["Студенческая среда", "Каждую среду студенты получают скидку 30% на билеты. Покажите действующий студенческий билет в кассе кинотеатра."],
    family: ["Семейный билет", "Специальная цена действует при покупке от трёх билетов на один сеанс, среди которых есть хотя бы один детский билет."],
    birthday: ["Праздник в Космик", "В день рождения, а также три дня до и после него, именинник получает скидку 20% и подарок при предъявлении документа."],
    viewer: ["День зрителя", "Каждый понедельник билеты на утренние и дневные сеансы доступны по единой цене 250 рублей."],
    date: ["Киносвидание", "Два билета и большой попкорн по специальной цене. Предложение действует с понедельника по четверг."],
    night: ["Ночной сеанс", "Скидка 15% на последний сеанс дня применяется автоматически при покупке билета онлайн или в кассе."]
  };

  const closeModals = () => {
    document.querySelectorAll(".modal.is-open").forEach((modal) => {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    });
    body.classList.remove("is-locked");
  };

  const openModal = (modal) => {
    if (!modal) return;
    closeModals();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    body.classList.add("is-locked");
    modal.querySelector("input, button")?.focus();
  };

  document.querySelectorAll("[data-modal-open]").forEach((button) => {
    button.addEventListener("click", () => {
      const [title, text] = promoInfo[button.dataset.modalOpen] || promoInfo.student;
      const modal = document.querySelector("#info-modal");
      modal.querySelector("#modal-title").textContent = title;
      modal.querySelector("#modal-text").textContent = text;
      openModal(modal);
    });
  });

  document.querySelectorAll("[data-lost-ticket]").forEach((button) => {
    button.addEventListener("click", () => openModal(document.querySelector("#ticket-modal")));
  });

  document.querySelector("[data-trailer]")?.addEventListener("click", () => {
    openModal(document.querySelector("#trailer-modal"));
  });

  document.querySelectorAll("[data-modal-close]").forEach((button) => button.addEventListener("click", closeModals));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModals();
  });

  document.querySelectorAll(".form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.classList.add("is-success");
      form.querySelector("button[type='submit'], button:not([type])")?.setAttribute("disabled", "true");
    });
  });

  document.querySelectorAll("[data-calendar-trigger]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const input = trigger.closest(".date-picker")?.querySelector(".date-picker__input");
      if (!input) return;
      try {
        input.showPicker();
      } catch {
        input.click();
      }
    });
  });

  const dateButtons = document.querySelectorAll("[data-date-label]");
  const selectedDate = document.querySelector(".schedule__selected-date");
  dateButtons.forEach((button) => {
    button.addEventListener("click", () => {
      dateButtons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      if (selectedDate) selectedDate.textContent = button.dataset.dateLabel;
    });
  });

  document.querySelectorAll(".date-picker__input").forEach((input) => {
    input.addEventListener("change", () => {
      if (!input.value) return;
      const date = new Date(`${input.value}T12:00:00`);
      const formattedDate = date.toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" });
      if (selectedDate) selectedDate.textContent = formattedDate;
      const customButton = input.closest(".date-picker")?.querySelector(".date-picker__custom");
      if (customButton) customButton.textContent = formattedDate;
      dateButtons.forEach((item) => item.classList.remove("is-active"));
    });
  });
});
