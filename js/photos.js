(() => {
  const album = document.querySelector("#photo-album");
  const cardTemplate = document.querySelector("#photo-card-template");
  const viewer = document.querySelector("#photo-viewer");
  const viewerImage = viewer.querySelector("img");
  const viewerVideo = viewer.querySelector("video");
  const viewerCaption = viewer.querySelector("#viewer-caption");
  const viewerNote = viewer.querySelector("#viewer-note");
  const carousel = document.querySelector(".photo-carousel");
  const slideButton = carousel.querySelector(".photo-carousel-image");
  const slideImage = slideButton.querySelector("img");
  const stage = carousel.querySelector(".photo-carousel-stage");
  function sizeSlide() {
    if (!slideImage.naturalWidth || !slideImage.naturalHeight) return;
    slideButton.style.setProperty("--slide-ratio", slideImage.naturalWidth / slideImage.naturalHeight);
    stage.style.setProperty("--slide-height", `${slideButton.offsetHeight}px`);
  }
  slideImage.addEventListener("load", sizeSlide);
  new ResizeObserver(sizeSlide).observe(slideButton);
  const videoMarker = carousel.querySelector("#slide-video-marker");
  const previousPreview = carousel.querySelector("#preview-previous");
  const nextPreview = carousel.querySelector("#preview-next");
  const farPrevious = carousel.querySelector("#preview-far-previous");
  const farNext = carousel.querySelector("#preview-far-next");
  const slideCaption = carousel.querySelector("#slide-caption");
  const slideNote = carousel.querySelector("#slide-note");
  const playButton = carousel.querySelector("#slide-play");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  let activeIndex = 0;
  let timer;
  let playing = !reduceMotion.matches;
  let inView = false;
  let hovering = false;
  let swipeStart;

  const slides = photoChapters.flatMap(chapter => [
    ...chapter.photos,
    ...(chapter.videos || []).map(video => ({ ...video, video: true }))
  ]);
  if (!slides.length) {
    document.querySelector("#fotos").hidden = true;
    document.querySelector(".hero-actions a[href='#fotos']").hidden = true;
    return;
  }

  function photoPath(photo) {
    return `assets/${photo.video ? "videos" : "images"}/${encodeURIComponent(photo.file)}`;
  }

  function videoPoster(video) {
    return `assets/thumbs/${encodeURIComponent(video.file)}.jpg`;
  }

  function showImage(image, photo) {
    image.alt = photo.alt;
    image.src = photoPath(photo);
  }

  const downloadStatus = document.querySelector("#album-download-status");

  async function downloadAlbum(button, chapters, filename) {
    button.disabled = true;
    downloadStatus.textContent = "Preparando la descarga…";
    try {
      const files = await Promise.all(chapters.flatMap(chapter => [
        ...chapter.photos,
        ...(chapter.videos || []).map(video => ({ ...video, video: true }))
      ].map(async photo => {
        const response = await fetch(photoPath(photo));
        if (!response.ok) throw new Error("No se encontró la foto.");
        return {
          name: `${chapter.month}/${photo.file}`,
          bytes: new Uint8Array(await response.arrayBuffer())
        };
      })));
      const url = URL.createObjectURL(createAlbumZip(files));
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      downloadStatus.textContent = "";
    } catch {
      downloadStatus.textContent = "No se pudo preparar el ZIP. Intenta descargarlo de nuevo.";
    } finally {
      button.disabled = false;
    }
  }

  function openViewer(photo) {
    setPlaying(false);
    viewerImage.hidden = Boolean(photo.video);
    viewerVideo.hidden = !photo.video;
    if (photo.video) {
      viewerVideo.src = photoPath(photo);
      viewerVideo.load();
    } else {
      showImage(viewerImage, photo);
    }
    viewerCaption.textContent = photo.title;
    viewerNote.textContent = photo.video ? photo.note : "";
    viewerNote.hidden = !photo.video || !photo.note;
    viewer.showModal();
    if (photo.video) viewerVideo.play().catch(() => {});
  }

  function animateMonth(chapter) {
    if (!chapter.open || reduceMotion.matches) return;
    const cards = chapter.querySelectorAll(".album-photo");
    const interval = Math.min(350, 4200 / Math.max(1, cards.length - 1));
    cards.forEach((card, index) => {
      card.animate([
        { opacity: 0, transform: `translate(${index % 2 ? 14 : -14}px, 23px) rotate(${index % 2 ? 5 : -5}deg) scale(.94)` },
        { opacity: 1, transform: "none" }
      ], {
        delay: index * interval,
        duration: 520,
        easing: "cubic-bezier(.2,.75,.3,1)",
        fill: "backwards"
      });
    });
  }

  const revealMonth = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      revealMonth.unobserve(entry.target);
      animateMonth(entry.target.parentElement);
    }
  });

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

      let grid;
      const media = document.createDocumentFragment();

      for (const photo of chapter.photos) {
        if (photo.day || !grid) {
          if (photo.day) {
            const day = document.createElement("h3");
            day.className = "album-day";
            day.textContent = photo.day;
            media.append(day);
          }
          grid = document.createElement("div");
          grid.className = "album-grid";
          media.append(grid);
        }
        const card = cardTemplate.content.cloneNode(true);
        const button = card.querySelector("button");
        showImage(card.querySelector("img"), photo);
        button.setAttribute("aria-label", `Ampliar foto: ${photo.title}`);
        button.addEventListener("click", () => openViewer(photo));
        card.querySelector("strong").textContent = photo.title;
        const note = card.querySelector("figcaption p span");
        note.textContent = photo.note || "";
        note.hidden = !photo.note;
        grid.append(card);
      }

      if (chapter.videos?.length) {
        const title = document.createElement("h3");
        title.className = "album-day";
        title.textContent = "Videos de los paseos";
        const videos = document.createElement("div");
        videos.className = "album-videos";
        for (const clip of chapter.videos) {
          const card = document.createElement("figure");
          const play = document.createElement("button");
          play.type = "button";
          play.setAttribute("aria-label", `Reproducir video: ${clip.title}`);
          const poster = document.createElement("img");
          poster.src = videoPoster(clip);
          poster.alt = "";
          poster.loading = "lazy";
          const icon = document.createElement("span");
          icon.className = "slide-video-marker";
          icon.setAttribute("aria-hidden", "true");
          icon.textContent = "▶";
          play.append(poster, icon);
          play.addEventListener("click", () => openViewer({ ...clip, video: true }));
          const caption = document.createElement("figcaption");
          const name = document.createElement("strong");
          name.textContent = clip.title;
          const note = document.createElement("p");
          note.textContent = clip.note;
          caption.append(name, note);
          card.append(play, caption);
          videos.append(card);
        }
        media.append(title, videos);
      }
      section.append(summary, media);
      let openedFromSummary = false;
      summary.addEventListener("click", () => {
        openedFromSummary = !section.open;
      });
      if (section.open) revealMonth.observe(summary);
      section.addEventListener("toggle", () => {
        revealMonth.unobserve(summary);
        if (section.open) {
          if (openedFromSummary) {
            requestAnimationFrame(() => {
              if (!section.open) return;
              const headerBottom = document.querySelector(".topbar").getBoundingClientRect().bottom;
              window.scrollBy({
                top: summary.getBoundingClientRect().top - headerBottom - 12,
                behavior: "instant"
              });
            });
          }
          animateMonth(section);
        } else {
          section.querySelectorAll(".album-photo").forEach(card => {
            card.getAnimations().forEach(animation => animation.cancel());
          });
        }
        openedFromSummary = false;
      });
      const row = document.createElement("div");
      row.className = "photo-chapter-row";
      const download = document.querySelector("#month-download-template").content.firstElementChild.cloneNode(true);
      download.setAttribute("aria-label", `Descargar fotos del ${chapter.month.toLowerCase()}`);
      download.title = download.getAttribute("aria-label");
      download.addEventListener("click", () => downloadAlbum(download, [chapter], `joel-noelia-mes-${index + 1}.zip`));
      row.append(section, download);
      return row;
    });

    album.replaceChildren(...sections);
  }

  renderChapters();
  const heart = document.querySelector(".hero-photo-heart");
  const heartPhotos = photoChapters.flatMap(chapter => chapter.photos);
  const heartShape = [6, 8, 11, 10, 7, 5, 3, 1];
  const shapeWeight = heartShape.reduce((sum, count) => sum + count, 0);
  const arrival = heartPhotos.map((_, index) => index);
  for (let index = arrival.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [arrival[index], arrival[swap]] = [arrival[swap], arrival[index]];
  }
  const directions = [
    ["-95%", "-160%", "-17deg"], ["130%", "-55%", "19deg"],
    ["-155%", "22%", "-12deg"], ["30%", "160%", "14deg"],
    ["0%", "-185%", "9deg"], ["135%", "120%", "22deg"],
    ["-115%", "130%", "-23deg"], ["0%", "0%", "-8deg"]
  ];
  let shown = 0;
  let weight = 0;
  for (const count of heartShape) {
    const row = document.createElement("div");
    weight += count;
    const end = Math.round(heartPhotos.length * weight / shapeWeight);
    const midpoint = shown + Math.floor((end - shown) / 2) - 1;
    while (shown < end) {
      const photo = heartPhotos[shown];
      const tile = document.createElement("img");
      tile.alt = "";
      tile.src = `assets/thumbs/${encodeURIComponent(photo.file)}.jpg`;
      tile.addEventListener("error", () => { tile.src = photoPath(photo); }, { once: true });
      const [x, y, tilt] = directions[arrival[shown] % directions.length];
      tile.style.setProperty("--tile-delay", `${arrival[shown] * 55}ms`);
      tile.style.setProperty("--tile-from-x", x);
      tile.style.setProperty("--tile-from-y", y);
      tile.style.setProperty("--tile-from-tilt", tilt);
      if (heart.childElementCount < 2 && shown === midpoint) tile.className = "heart-notch";
      row.append(tile);
      shown++;
    }
    heart.append(row);
  }
  const downloadAll = document.querySelector("#album-download-all");
  downloadAll.addEventListener("click", () => downloadAlbum(downloadAll, photoChapters, "joel-noelia-album.zip"));

  function showSlide(index, direction = 0) {
    activeIndex = (index + slides.length) % slides.length;
    const photo = slides[activeIndex];
    videoMarker.hidden = !photo.video;
    if (photo.video) {
      slideImage.src = videoPoster(photo);
      slideImage.alt = "";
    } else {
      showImage(slideImage, photo);
    }
    slideButton.style.setProperty("--slide-backdrop", `url("${slideImage.src}")`);
    if (slideImage.complete) sizeSlide();
    slideButton.setAttribute("aria-label", `${photo.video ? "Reproducir video" : "Ampliar foto"}: ${photo.title}`);
    slideCaption.textContent = photo.title;
    slideNote.textContent = photo.video ? photo.note : "";
    slideNote.hidden = !photo.video || !photo.note;

    if (slides.length < 2) return;
    const previous = slides[(activeIndex - 1 + slides.length) % slides.length];
    const next = slides[(activeIndex + 1) % slides.length];
    setPreview(previousPreview, previous);
    setPreview(nextPreview, next);
    if (slides.length >= 5) {
      const before = slides[(activeIndex - 2 + slides.length) % slides.length];
      const after = slides[(activeIndex + 2) % slides.length];
      farPrevious.src = before.video ? videoPoster(before) : photoPath(before);
      farNext.src = after.video ? videoPoster(after) : photoPath(after);
    }

    if (!direction || reduceMotion.matches) return;
    const incoming = direction > 0 ? nextPreview : previousPreview;
    const outgoing = direction > 0 ? previousPreview : nextPreview;
    for (const card of [slideButton, previousPreview, nextPreview]) {
      card.getAnimations().forEach(animation => animation.cancel());
    }
    const center = slideButton.getBoundingClientRect();
    const side = incoming.getBoundingClientRect();
    const horizontal = side.left + side.width / 2 - center.left - center.width / 2;
    const vertical = side.top + side.height / 2 - center.top - center.height / 2;
    const sideScale = side.width / center.width;
    const angle = direction * (matchMedia("(max-width: 540px)").matches ? 7 : 11);
    const options = { duration: 570, easing: "cubic-bezier(.21,.72,.28,1)" };
    slideButton.animate([
      { translate: `${horizontal}px ${vertical}px`, scale: sideScale, rotate: `${angle}deg`, opacity: .78, zIndex: 1 },
      { translate: `${horizontal * .7}px ${vertical * .37}px`, scale: .78, rotate: `${angle * .48}deg`, opacity: .95, zIndex: 2, offset: .35 },
      { translate: "0 0", scale: 1, rotate: "0deg", opacity: 1, zIndex: 2 }
    ], options);
    outgoing.animate([
      { translate: `${horizontal}px ${-vertical}px`, scale: 1 / sideScale, rotate: "0deg", zIndex: 2 },
      { translate: `${horizontal * .42}px ${-vertical * .36}px`, scale: 1.25, rotate: `${-angle * .65}deg`, zIndex: 1, offset: .48 },
      { translate: "0 0", scale: 1, rotate: `${-angle}deg`, zIndex: 1 }
    ], options);
    incoming.animate([{ opacity: .15 }, { opacity: 1 }], options);
  }

  function setPreview(button, item) {
    const image = button.querySelector("img");
    button.classList.toggle("is-video", Boolean(item.video));
    image.src = item.video ? videoPoster(item) : photoPath(item);
  }

  function scheduleSlide() {
    clearTimeout(timer);
    if (playing && inView && !hovering && !document.hidden && slides.length > 1) {
      timer = setTimeout(() => {
        showSlide(activeIndex + 1, 1);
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
    showSlide(activeIndex + direction, direction);
  }

  showSlide(0);
  setPlaying(playing);
  carousel.querySelector(".photo-controls").hidden = slides.length === 1;
  previousPreview.hidden = nextPreview.hidden = slides.length === 1;
  if (slides.length < 5) farPrevious.hidden = farNext.hidden = true;
  previousPreview.addEventListener("click", () => stepSlide(-1));
  nextPreview.addEventListener("click", () => stepSlide(1));
  carousel.querySelector("#slide-previous").addEventListener("click", () => stepSlide(-1));
  carousel.querySelector("#slide-next").addEventListener("click", () => stepSlide(1));
  playButton.addEventListener("click", () => setPlaying(!playing));
  slideButton.addEventListener("click", () => openViewer(slides[activeIndex]));
  slideButton.addEventListener("touchstart", event => {
    swipeStart = event.touches.length === 1 ? event.touches[0] : undefined;
  }, { passive: true });
  slideButton.addEventListener("touchcancel", () => { swipeStart = undefined; });
  slideButton.addEventListener("touchend", event => {
    const start = swipeStart;
    swipeStart = undefined;
    if (!start || slides.length < 2) return;
    const end = Array.from(event.changedTouches).find(touch => touch.identifier === start.identifier);
    if (!end) return;
    const horizontal = end.clientX - start.clientX;
    const vertical = end.clientY - start.clientY;
    if (Math.abs(horizontal) < 42 || Math.abs(horizontal) < Math.abs(vertical) * 1.3) return;
    event.preventDefault();
    stepSlide(horizontal < 0 ? 1 : -1);
  });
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
  viewer.addEventListener("close", () => viewerVideo.pause());
})();
