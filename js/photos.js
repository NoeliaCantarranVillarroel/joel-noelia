(() => {
  const album = document.querySelector("#photo-album");
  const cardTemplate = document.querySelector("#photo-card-template");
  const viewer = document.querySelector("#photo-viewer");
  const viewerImage = viewer.querySelector("img");
  const viewerCaption = viewer.querySelector("#viewer-caption");
  const viewerDownload = viewer.querySelector("#viewer-download");
  const carousel = document.querySelector(".photo-carousel");
  const slideButton = carousel.querySelector(".photo-carousel-image");
  const slideImage = slideButton.querySelector("img");
  const slideCaption = carousel.querySelector("#slide-caption");
  const slideDownload = carousel.querySelector("#slide-download");
  const playButton = carousel.querySelector("#slide-play");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  let activeIndex = 0;
  let timer;
  let playing = !reduceMotion.matches;
  let inView = false;
  let hovering = false;

  const slides = photoChapters.flatMap(chapter =>
    chapter.photos.map(photo => ({ ...photo, month: chapter.month }))
  );
  if (!slides.length) {
    document.querySelector("#fotos").hidden = true;
    document.querySelector(".hero-actions a[href='#fotos']").hidden = true;
    return;
  }

  function photoPath(photo) {
    return `assets/images/${encodeURIComponent(photo.file)}`;
  }

  function showImage(image, photo) {
    image.alt = photo.alt;
    image.src = photoPath(photo);
  }

  function setDownload(link, photo) {
    link.href = photoPath(photo);
    link.download = photo.file;
    link.setAttribute("aria-label", `Descargar foto: ${photo.title}`);
  }

  function openViewer(photo) {
    setPlaying(false);
    showImage(viewerImage, photo);
    viewerCaption.textContent = photo.title;
    setDownload(viewerDownload, photo);
    viewer.showModal();
  }

  function renderChapters() {
    const sections = photoChapters.map((chapter, index) => {
      const section = document.createElement("details");
      section.className = "photo-outing";
      section.name = "album-chapters";
      section.open = index === 0;

      const summary = document.createElement("summary");
      const heart = document.createElement("span");
      heart.className = "chapter-heart";
      heart.setAttribute("aria-hidden", "true");
      heart.textContent = "♥";
      const heading = document.createElement("span");
      heading.className = "chapter-heading";
      const month = document.createElement("strong");
      month.textContent = chapter.month;
      const title = document.createElement("span");
      title.textContent = chapter.title;
      heading.append(month, title);
      summary.append(heart, heading);

      const grid = document.createElement("div");
      grid.className = "album-grid";

      for (const photo of chapter.photos) {
        const card = cardTemplate.content.cloneNode(true);
        const button = card.querySelector("button");
        showImage(card.querySelector("img"), photo);
        button.setAttribute("aria-label", `Ampliar foto: ${photo.title}`);
        button.addEventListener("click", () => openViewer(photo));
        card.querySelector("strong").textContent = photo.title;
        const note = card.querySelector("figcaption p span");
        note.textContent = photo.note || "";
        note.hidden = !photo.note;
        setDownload(card.querySelector("a"), photo);
        grid.append(card);
      }

      section.append(summary, grid);
      return section;
    });

    album.replaceChildren(...sections);
  }

  renderChapters();

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    const photo = slides[activeIndex];
    showImage(slideImage, photo);
    slideButton.setAttribute("aria-label", `Ampliar foto: ${photo.title}`);
    slideCaption.textContent = `${activeIndex + 1} / ${slides.length} · ${photo.month} · ${photo.title}`;
    setDownload(slideDownload, photo);
  }

  function scheduleSlide() {
    clearTimeout(timer);
    if (playing && inView && !hovering && !document.hidden && slides.length > 1) {
      timer = setTimeout(() => {
        showSlide(activeIndex + 1);
        scheduleSlide();
      }, 5500);
    }
  }

  function setPlaying(value) {
    playing = value;
    playButton.textContent = value ? "Ⅱ" : "▶";
    playButton.setAttribute("aria-label", value ? "Pausar carrusel" : "Reproducir carrusel");
    slideCaption.setAttribute("aria-live", value ? "off" : "polite");
    scheduleSlide();
  }

  function stepSlide(direction) {
    setPlaying(false);
    showSlide(activeIndex + direction);
  }

  showSlide(0);
  setPlaying(playing);
  carousel.querySelector(".photo-controls").hidden = slides.length === 1;
  carousel.querySelector("#slide-previous").addEventListener("click", () => stepSlide(-1));
  carousel.querySelector("#slide-next").addEventListener("click", () => stepSlide(1));
  playButton.addEventListener("click", () => setPlaying(!playing));
  slideButton.addEventListener("click", () => openViewer(slides[activeIndex]));
  carousel.addEventListener("focusin", event => {
    if (event.target !== playButton) setPlaying(false);
  });
  carousel.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") {
      hovering = true;
      scheduleSlide();
    }
  });
  carousel.addEventListener("pointerleave", () => {
    hovering = false;
    scheduleSlide();
  });
  carousel.addEventListener("keydown", event => {
    if (slides.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    stepSlide(event.key === "ArrowLeft" ? -1 : 1);
  });

  reduceMotion.addEventListener("change", event => {
    if (event.matches) setPlaying(false);
  });
  document.addEventListener("visibilitychange", scheduleSlide);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting && entry.intersectionRatio >= .35;
    scheduleSlide();
  }, { threshold: .35 }).observe(carousel);

  viewer.querySelector("#viewer-close").addEventListener("click", () => viewer.close());
})();
