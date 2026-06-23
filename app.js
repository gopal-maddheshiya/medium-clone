// SEARCH

const searchInput =
  document.querySelector(
    ".search-box input"
  );

if (searchInput) {

  searchInput.addEventListener(
    "keyup",
    function () {

      const value =
        this.value.toLowerCase();

      const posts =
        document.querySelectorAll(
          ".post"
        );

      posts.forEach(post => {

        const text =
          post.innerText.toLowerCase();

        if (text.includes(value)) {

          post.style.display =
            "flex";

        } else {

          post.style.display =
            "none";

        }

      });

    });

}

// BOOKMARK

const saveButtons =
  document.querySelectorAll(
    ".post-actions button:first-child"
  );

saveButtons.forEach(btn => {

  btn.addEventListener(
    "click",
    () => {

      btn.innerText =
        "Saved ✓";

      btn.style.background =
        "#dff6dd";

      let saved =
        JSON.parse(
          localStorage.getItem(
            "savedPosts"
          )
        ) || [];

      saved.push(
        btn.closest(".post")
          .querySelector("h2")
          .innerText
      );

      localStorage.setItem(
        "savedPosts",
        JSON.stringify(saved)
      );

    });

});

// SHARE

const shareButtons =
  document.querySelectorAll(
    ".post-actions button:last-child"
  );

shareButtons.forEach(btn => {

  btn.addEventListener(
    "click",
    () => {

      navigator.clipboard
        .writeText(
          window.location.href
        );

      alert(
        "Link copied!"
      );

    });

});

// STAFF PICKS

const staffPicks =
  document.querySelectorAll(
    ".staff-pick"
  );

staffPicks.forEach(item => {

  item.addEventListener(
    "click",
    () => {

      alert(
        item.innerText
      );

    });

});

// TOPICS

const topics =
  document.querySelectorAll(
    ".topics button"
  );

topics.forEach(topic => {

  topic.addEventListener(
    "click",
    () => {

      const keyword =
        topic.innerText
          .toLowerCase();

      const posts =
        document.querySelectorAll(
          ".post"
        );

      posts.forEach(post => {

        const content =
          post.innerText
            .toLowerCase();

        if (
          content.includes(keyword)
        ) {

          post.style.display =
            "flex";

        } else {

          post.style.display =
            "none";

        }

      });

    });

});

// PROFILE

const profile =
  document.querySelector(
    ".profile"
  );

if (profile) {

  profile.addEventListener(
    "click",
    () => {

      window.location.href =
        "profile.html";

    });

}

// WRITE BUTTON

const writeBtn =
  document.querySelector(
    ".write-btn"
  );

if (writeBtn) {

  writeBtn.addEventListener(
    "click",
    () => {

      window.location.href =
        "write.html";

    });

}

// =========================
// POST TITLE
// =========================

const titles =
  document.querySelectorAll(
    ".post h2"
  );

titles.forEach(title => {

  title.addEventListener(
    "click",
    () => {

      alert(
        "Open Article:\n\n" +
        title.innerText
      );

    });

});

// =========================
// NOTIFICATION
// =========================

const bell =
  document.querySelector(
    ".icon-btn"
  );

if (bell) {

  bell.addEventListener(
    "click",
    () => {

      alert(
        "You have 3 new notifications"
      );

    });

}

// =========================
// TABS
// =========================

const tabs =
  document.querySelectorAll(
    ".feed-tabs button"
  );

tabs.forEach(tab => {

  tab.addEventListener(
    "click",
    () => {

      tabs.forEach(btn => {

        btn.classList.remove(
          "active"
        );

      });

      tab.classList.add(
        "active"
      );

    });

});

// =========================
// LOG
// =========================

console.log(
  "Medium Clone Loaded"
);