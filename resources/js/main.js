document.addEventListener('DOMContentLoaded', () => {
	  fullPage();
    tabSlide();
	  mvisSlide();
    document.querySelector('.sec03 .inner .cont').tab();
  motionEffect();
  contMotion();
    const headerutil = document.querySelector('.header-utils');
    if(headerutil) {
        headerutil.toggleItems({ autoClose: false });
    }
  })
  
  

  
  const fullPage = () => {
	let SCROLL_PAGE = 1;
	const SCROLL_DURATION = 600;
	const sec = document.querySelectorAll('[class^=sec]');
	const sections = document.querySelectorAll('[class^=sec]:not(.sec04');
	
	const wheelChecker = {
	  lastCompleteTime: Date.now(),
	  beforeTimeStamp: 0,
	  delayTime: 250,
	  badRange: 2.2,
	  isScrolling: false,
	};
  
  
	
	  handleDisplaySize();
	  adjustSectionHeight();
	
	  window.addEventListener("resize", () => {
		handleDisplaySize();
		adjustSectionHeight();
	  });
	
  
	  
	
	function handleDisplaySize() {
	  const displayWidth = window.innerWidth;
	  if (displayWidth >= 1367) {
		window.addEventListener("wheel", wheelEventHandler, { passive: false });
		window.addEventListener("touchstart", touchStartHandler);
		window.addEventListener("touchmove", touchMoveHandler);
		window.addEventListener("touchend", touchEndHandler);
		document.addEventListener("keydown", keydownHandler);
	  } else {
		window.removeEventListener("wheel", wheelEventHandler);
		window.removeEventListener("touchstart", touchStartHandler);
		window.removeEventListener("touchmove", touchMoveHandler);
		window.removeEventListener("touchend", touchEndHandler);
		document.removeEventListener("keydown", keydownHandler);
	  }
	}
	
	let startY = 0, endY = 0, startX = 0, endX = 0;
	let hasMoved = false;
	
	function touchStartHandler(e) {
	  const touch = e.touches[0];
	  startY = touch.clientY;
	  startX = touch.clientX;
	  hasMoved = false;
	}
	
	function touchMoveHandler(e) {
	  const touch = e.touches[0];
	  endY = touch.clientY;
	  endX = touch.clientX;
	  if (Math.abs(startX - endX) > 10 || Math.abs(startY - endY) > 10) {
		hasMoved = true;
	  }
	}
	
	function touchEndHandler() {
	  if (!hasMoved) return;
	  const deltaX = startX - endX;
	  const deltaY = startY - endY;
	  if (Math.abs(deltaX) > Math.abs(deltaY)) return;
	  if (deltaY > 100) {
		scrollToSection(SCROLL_PAGE + 1);
	  } else if (deltaY < -100) {
		scrollToSection(SCROLL_PAGE - 1);
	  }
	}
	
	function keydownHandler(e) {
	  if (wheelChecker.isScrolling) return;
	  switch (e.key) {
		case "ArrowDown":
		case "PageDown":
		  if (SCROLL_PAGE < 5) scrollToSection(SCROLL_PAGE + 1);
		  break;
		case "ArrowUp":
		case "PageUp":
		  if (SCROLL_PAGE > 2) scrollToSection(SCROLL_PAGE - 1);
		  break;
		case "Home":
		  scrollToSection(1);
		  break;
		case "End":
		  scrollToSection(5);
		  break;
	  }
	}
	
	function wheelEventHandler(e) {
  
	  const deltaY = e.deltaY;
	  const timing = e.timeStamp - wheelChecker.beforeTimeStamp;
	  const valuePerSec = Math.abs(deltaY / timing);
	  const currentTime = Date.now();
	  if(document.querySelector('html').classList.contains("lock")){
		return false;
	}
	  wheelChecker.beforeTimeStamp = e.timeStamp;
  
	  const sec01 = document.querySelector(".sec01");
	  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
	  const sec01Height = sec01.offsetHeight;
  
	  if (SCROLL_PAGE === 1 && scrollTop + window.innerHeight < sec01Height) {
		// 일반 스크롤 허용
		return;
	  }
	  
	  e.preventDefault();
	  if (wheelChecker.isScrolling || (currentTime - wheelChecker.lastCompleteTime < wheelChecker.delayTime)) return;
	  if (timing < 200 && valuePerSec < wheelChecker.badRange) return;
	
	  wheelChecker.isScrolling = true;
	  if (deltaY > 0 && SCROLL_PAGE < 5) {
		SCROLL_PAGE++;
	  } else if (deltaY < 0 && SCROLL_PAGE > 1) {
		SCROLL_PAGE--;
	  }
  

	  const posTop = (SCROLL_PAGE - 1) * window.innerHeight;
	  window.scrollTo({ top: posTop, behavior: "smooth" });
	  setTimeout(() => {
		sessionStorage.setItem("currentSectionPage", SCROLL_PAGE);
		wheelChecker.isScrolling = false;
		wheelChecker.lastCompleteTime = Date.now();
	  }, SCROLL_DURATION);
	}
	
	function scrollToSection(index) {
	  if (wheelChecker.isScrolling) return;
	  wheelChecker.isScrolling = true;
	  const posTop = (index - 1) * window.innerHeight;
	  window.scrollTo({ top: posTop, behavior: "smooth" });
	  setTimeout(() => {
		updateActiveSection();
		sessionStorage.setItem("currentSectionPage", index);
		wheelChecker.isScrolling = false;
		SCROLL_PAGE = index;
	  }, SCROLL_DURATION);
	}
	
	
	function adjustSectionHeight() {
	  const windowWidth = window.innerWidth;
	  const windowHeight2 = window.innerHeight;
	  const windowHeight = window.innerHeight;
		
	  const section1 = document.querySelector(".sec01");
	
	  const section4 = document.querySelector(".sec04");
	  if(windowWidth >= 1921 && windowHeight2 > 786){
		sections.forEach(section => section.style.height = `${windowHeight}px`);
	  }
	  else if (windowWidth >= 1367 && windowHeight2 > 786) {
		sections.forEach(section => section.style.height = `${windowHeight}px`);
        section4.style.height = "auto";
	  } else if (windowWidth >= 1367 && windowHeight2 < 786) {
		sections.forEach(section => section.style.height = `${windowHeight}px`);
        section4.style.minHeight = "auto";
	  } else {
		sections.forEach(section => section.style.height = "auto");
        section4.style.minHeight = "auto";
        section4.style.height = "auto";
	  }
	}
  };
  
  
  
  
  
  //메인 비쥬얼
  const mvisSlide = () => {
	const mvis = document.querySelector('.mvis');
  
  
	const mvisSwiper = new Swiper(mvis, {
		slidesPerView: 1,
		spaceBetween: 0,
		loop: controlLoop(mvis, 1),
		autoplay: {
			delay: 15000,
		},
		effect: 'fade',
		speed: 1000, 
        navigation: {
			nextEl: '.mvis-nav .btn-next',
			prevEl: '.mvis-nav .btn-prev',
		},
        	pagination: {
			el: '.mvis-ctrl .pagination',
			clickable: 'true',
			type: 'bullets',
  
		},
    
		breakpoints: {
			360: {
				slidesPerView: 1,
				spaceBetween: 0,
			},
			640: {
				slidesPerView: 1,
				spaceBetween: 0,
			},
			1300: {
				slidesPerView: 1,
				spaceBetween: 0,
  
			}
		},
    
	})
	controlAutoPlay(mvis, mvisSwiper);
  }

const tabSlide = () => {
  const container = document.querySelector('.sec03 .tab-slide');

  // 1번만 복제
  container.innerHTML += container.innerHTML;

  let pos = 0;
  const speed = 1;

  const loopWidth = container.scrollWidth / 2;

  const animate = () => {
    pos -= speed;

    // 핵심: 정확한 위치 리셋
    if (Math.abs(pos) >= loopWidth) {
      pos += loopWidth; 
    }

    container.style.transform = `translate3d(${pos}px, 0, 0)`;
    requestAnimationFrame(animate);
  };

  animate();
};

document.addEventListener('DOMContentLoaded', tabSlide);
  
const motionEffect = () => {
    const boxes = gsap.utils.toArray('[class^="deco-box"]');
    const texts = gsap.utils.toArray('[class^="txt-box"]');

    const rowsTopToBottom = [
      boxes.slice(36, 46),  // row-4: 10개
      boxes.slice(25, 36),  // row-3: 11개
      boxes.slice(13, 25),  // row-2: 13개
      boxes.slice(0,  13),  // row-1: 13개
    ];
    const rows = [...rowsTopToBottom].reverse();

    const textRowsTopToBottom = [
      texts.slice(36, 46),  // row-4
      texts.slice(25, 37),  // row-3
      texts.slice(13, 25),  // row-2
      texts.slice(0,  13),  // row-1
    ];
    const textRows = [...textRowsTopToBottom].reverse();


    const remainCounts = [4, 3, 2, 1];

    // 초기 상태
    gsap.set(boxes, { x: 1000, opacity: 0, scale: 0.95 });
    gsap.set(texts, { opacity: 0 });

    const tl = gsap.timeline();
    const baseGap    = 0.08;
    const chainDelay = 0.5;
    const BOX_DURATION = 0.4;

    const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const rand = () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)];

    const firstStartTimes = [];

    // ========================
    // Phase 1: 등장
    // ========================
    rows.forEach((row, rowIndex) => {
      row.forEach((box, colIndex) => {
        let startTime;
        if (colIndex === 0) {
          startTime = rowIndex === 0
            ? 0
            : firstStartTimes[rowIndex - 1] + baseGap + chainDelay;
          firstStartTimes[rowIndex] = startTime;
        } else {
          startTime = firstStartTimes[rowIndex] + colIndex * baseGap;
        }

        const orderIndex =
          rows.slice(0, rowIndex).reduce((sum, r) => sum + r.length, 0) + colIndex;
        const textEl = texts[orderIndex];

        tl.to(box, {
          x: 0, opacity: 1, scale: 1,
          duration: BOX_DURATION,
          ease: "power3.out",
        }, startTime);


        if (textEl && textEl.textContent.trim() !== "") {
          const finalChar = textEl.textContent;
          const textStart = startTime + BOX_DURATION * 0.8;
          const duration  = Math.max(
            0.3 + 0.9,
            BOX_DURATION * 0.8 - orderIndex * 0.02
          );

          tl.call(() => {
            let elapsed = 0;
            const iv = setInterval(() => {
              elapsed += 0.05;
              if (elapsed >= duration) {
                textEl.textContent = finalChar;
                clearInterval(iv);
              } else {
                textEl.textContent = rand();
              }
            }, 50);
          }, null, textStart);

          tl.to(textEl, {
            opacity: 1,
            duration: duration * 0.8,
            ease: "power1.out",
          }, textStart);

          tl.fromTo(textEl,
            { scale: 0.8 },
            { scale: 1, duration: 0.25, ease: "back.out(3)" },
            textStart
          );
        }
      });
    });


    tl.to({}, { duration: 0.8 });


    rows.forEach((row, rowIndex) => {
      const remain = remainCounts[rowIndex];
      const allTexts = textRows[rowIndex];

      // 오른쪽 끝(row 마지막)부터 remain 바로 다음까지 역순으로
      const totalCells = row.length;
      for (let ci = totalCells - 1; ci >= remain; ci--) {
        const box    = row[ci];
        const textEl = allTexts[ci];
        const revI   = totalCells - 1 - ci; 
        const startAt = "-=0.2+=" + revI * 0.08;

        // 박스 사라짐
        tl.to(box, {
          x: 1000, opacity: 0,
          duration: 0.2,
          ease: "power2.in",
        }, startAt);

       
        if (textEl) {
          if (textEl.textContent.trim() !== "") {
            tl.call(() => {
              let elapsed = 0;
              const iv = setInterval(() => {
                elapsed += 0.05;
                if (elapsed >= 0.3) {
                  textEl.textContent = "";
                  clearInterval(iv);
                } else {
                  textEl.textContent = rand();
                }
              }, 40);
            }, null, startAt);
          }
          tl.to(textEl, {
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
          }, startAt);
        }
      }

      // remain 범위 내 index 1 이상 텍스트도 사라짐 (박스 유지, 글자만 제거)
      // 실제 글자 있는 셀만 셔플
      for (let ci = remain - 1; ci >= 1; ci--) {
        const textEl = allTexts[ci];
        if (!textEl) continue;
        const revI = totalCells - 1 - ci;
        const startAt = "-=0.2+=" + revI * 0.08;
        if (textEl.textContent.trim() !== "") {
          tl.call(() => {
            let elapsed = 0;
            const iv = setInterval(() => {
              elapsed += 0.05;
              if (elapsed >= 0.3) {
                textEl.textContent = "";
                clearInterval(iv);
              } else {
                textEl.textContent = rand();
              }
            }, 40);
          }, null, startAt);
        }
        tl.to(textEl, {
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
        }, startAt);
      }
    });


    const wait = (ms) => new Promise((res) => setTimeout(res, ms));

    tl.add(() => {
      (async () => {
        const maxRemain = Math.max(...remainCounts); 
        const stepWidth = 116;
        const alignRight = window.innerWidth / 2 + (maxRemain * stepWidth) / 2;

        for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
          const row        = rows[rowIndex];
          const groupTexts = textRows[rowIndex];
          const remain     = remainCounts[rowIndex];

          const activeBoxes = row.slice(0, remain);
          if (!activeBoxes.length) continue;

          const lastBox = activeBoxes[activeBoxes.length - 1];
          const lastRect = lastBox.getBoundingClientRect();
          const dx = alignRight - (lastRect.left + stepWidth);

          await gsap.to(activeBoxes, {
            x: `+=${dx}`,
            duration: 0.5,
            ease: "power3.inOut",
          });

          const firstText = groupTexts[0];
          if (firstText) {
            const boxRect  = activeBoxes[0].getBoundingClientRect();
            const textRect = firstText.getBoundingClientRect();
            await gsap.to(firstText, {
              x: `+=${boxRect.left - textRect.left}`,
              duration: 0.2,
              ease: "power2.inOut",
              position: "static"
            });
          }

          await wait(140);
        }
        await wait(400);
        const allActiveBoxes = rows.flatMap((row, ri) => row.slice(0, remainCounts[ri]));
        const allActiveTexts = textRows.map((tRow) => tRow[0]).filter(Boolean);
 
        await gsap.to([...allActiveBoxes, ...allActiveTexts], {
          opacity: 0,
          duration: 0.5,
          ease: "power2.inOut",
        });

        await wait(200);
        const tipsArea = document.querySelector('.tips-area');
        await gsap.to(tipsArea, {
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          pointerEvents: "auto",
        });

      })();
    });
  };

  const contMotion = () => {
        let left = document.querySelector(".partners-left") 
          let tl = gsap.timeline ()
          .from( left, {x:-100, stagger:0.05, opacity:0, duration:1, ease:"power3.out"})
          
          ScrollTrigger.create ({
              trigger: left,
              start: "center 100%", 
              end:"top 50%",
              toggleActions: "play none none reverse ",
              animation:tl
              })

         let right= document.querySelector(".teams-right") 
          let tl2 = gsap.timeline ()
          .from( right, {x:100, stagger:0.05, opacity:0, duration:1, ease:"power3.out"})
          
          ScrollTrigger.create ({
              trigger: right,
              start: "center 100%", 
              end:"top 50%",
              toggleActions: "play none none reverse ",
              animation:tl2
              })
    };
  
  const controlAutoPlay = (slide, swiper) => {
	slide.querySelector(".btn-play").addEventListener('click', () => {
		swiper.autoplay.start();
		slide.querySelector(".btn-play").style.display = "none";
		slide.querySelector(".btn-stop").style.display = "flex";
	})
  
	slide.querySelector(".btn-stop").addEventListener('click', () => {
		swiper.autoplay.stop();
		slide.querySelector(".btn-stop").style.display = "none";
		slide.querySelector(".btn-play").style.display = "flex";
	})
  }
  const controlLoop = (slide, slidePerView) => slide.querySelectorAll('.swiper-slide').length > slidePerView;
  const controlClass = (slide, slidePerView) => slide.querySelectorAll('.swiper-slide').length > slidePerView ? slide.classList.add('able') : slide.classList.remove('able');
  

  
/* ******************* *
* Tab
* ******************* */
class Tab {
    constructor(obj) {
        let keys = {
            end: 35,
            home: 36,
            left: 37,
            up: 38,
            right: 39,
            down: 40,
            tab: 9,
        };
        let direction = {
            37: -1,
            38: 1,
            39: 1,
            40: -1,
        };

        this.keys = keys;
        this.direction = direction;
        this.obj = obj;
        this.tablist = this.obj.querySelector('.tab-list');
        this.tabContainer = this.obj.querySelector('.tab-container');
        this.tabs = this.tablist.querySelectorAll("[role='tab']");
        this.panels = this.tabContainer.children;

        this._delay = this.determineDelay();
    }

    init() {
        this.onLoad();
        this.bindEvent();
    }

    onLoad() {
        let activeTabId = this.obj.getAttribute('data-tab');

        let initialTab = null;

        if (activeTabId) {
            initialTab = Array.from(this.tabs).find(t => t.getAttribute('aria-controls') === activeTabId);
        }

        if (!initialTab && this.tabs.length) {
            initialTab = this.tabs[0];
        }

        if (initialTab) {
            this.activateTab(initialTab, false);
        }
    }

    bindEvent() {
        [...this.tabs].forEach((i, idx) => this.addListeners(idx));
    }

    addListeners(index) {
        this.tabs[index].addEventListener('click', this.tabClickEvt.bind(this));
        this.tabs[index].addEventListener('keydown', this.tabKeydownEvt.bind(this));
        this.tabs[index].addEventListener('keyup', this.tabKeyupEvt.bind(this));
        this.tabs[index].index = index;
    }

    tabClickEvt(event) {
        event.preventDefault();
        let tab = event.currentTarget;
        this.activateTab(tab, true);
    }

    tabKeydownEvt(event) {
        let key = event.keyCode;
        switch (key) {
            case this.keys.end:
                event.preventDefault();
                this.activateTab(this.tabs[this.tabs.length - 1], true);
                break;
            case this.keys.home:
                event.preventDefault();
                this.activateTab(this.tabs[0], true);
                break;
            case this.keys.up:
            case this.keys.down:
                this.determineOrientation(event);
                break;
        }
    }

    tabKeyupEvt(event) {
        let key = event.keyCode;
        switch (key) {
            case this.keys.left:
            case this.keys.right:
                this.determineOrientation(event);
                break;
        }
    }

    determineOrientation(event) {
        let key = event.keyCode;
        let vertical = this.tablist.getAttribute('aria-orientation') == 'vertical';
        let proceed = false;
        if (vertical) {
            if (key === this.keys.up || key === this.keys.down) {
                event.preventDefault();
                proceed = true;
            }
        } else {
            if (key === this.keys.left || key === this.keys.right) {
                proceed = true;
            }
        }
        if (proceed) {
            this.switchTabOnArrowPress(event);
        }
    }

    switchTabOnArrowPress(event) {
        let pressed = event.keyCode;
        [...this.tabs].forEach(i => i.addEventListener('focus', this.focusEvt));
        if (this.direction[pressed]) {
            let target = event.target;
            if (target.index !== undefined) {
                let destIndex = target.index + this.direction[pressed];
                if (this.tabs[destIndex]) {
                    this.activateTab(this.tabs[destIndex], true);
                } else if (pressed === this.keys.left || pressed === this.keys.up) {
                    this.activateTab(this.tabs[this.tabs.length - 1], true);
                } else if (pressed === this.keys.right || pressed == this.keys.down) {
                    this.activateTab(this.tabs[0], true);
                }
            }
        }
    }

    activateTab(tab, setFocus) {
        setFocus = setFocus !== undefined ? setFocus : true;
        let id = tab.getAttribute('aria-controls');

        if (tab.getAttribute('target') === '_blank') {
            let openNewWindow = window.open('about:blank');
            openNewWindow.location.href = '#' + id;
            return;
        }

        this.obj.setAttribute('data-tab', id);

        this.deactivateTabs();

        tab.classList.add('active');
        tab.setAttribute('title', '선택됨');
        tab.setAttribute('aria-selected', 'true');
        tab.removeAttribute('tabindex');
        tab.removeAttribute('hidden');
        tab.parentNode.classList.add('on');

        if (setFocus) {
            try { tab.focus(); } catch (e) { /* ignore */ }
        }

        [...this.panels].forEach((item) => {
            if (id === 'all') {
                item.classList.add('active');
                item.removeAttribute('hidden');
            } else {
                if (item.id === id) {
                    item.classList.add('active');
                    item.removeAttribute('hidden');
                }
            }
        });

        const panel = document.getElementById(id);
        if (!panel) return;

        let moreBtn = panel.querySelector('.more');

        if (!moreBtn) {
            const focusables = panel.querySelectorAll('a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])');
            if (focusables.length) {
                moreBtn = focusables[focusables.length - 1];
            }
        }


        if (panel._moreKeyHandler) {
            panel._moreKeyHandler = null;
        }


        const handler = (e) => {
            const isTab = e.key === 'Tab' || e.keyCode === 9;
            if (!isTab) return;

            const index = Array.from(this.tabs).indexOf(tab);

            if (e.shiftKey) {
                if (index > 0) {
                    e.preventDefault();
                    this.focusPrevTab(tab);
                }
            } else {
                if (index < this.tabs.length - 1) {
                    e.preventDefault();
                    this.focusNextTab(tab);
                }
            }
        };

        panel._moreKeyHandler = handler;
    }

    deactivateTabs() {
        [...this.tabs].forEach(i => {
            i.classList.remove('active');
            i.setAttribute('tabindex', '-1');
            i.setAttribute('aria-selected', 'false');
            i.removeAttribute('title');
            i.removeEventListener('focus', this.focusEvt);
            i.parentNode.classList.remove('on');
        });

        [...this.panels].forEach(p => {
            if (p._moreKeyHandler) {
                const more = p.querySelector('.more') || p.querySelector('a[href], button, [tabindex]:not([tabindex="-1"])');
                if (more) {
                    more.removeEventListener('keydown', p._moreKeyHandler);
                }
                p._moreKeyHandler = null;
            }
            p.setAttribute('hidden', 'hidden');
            p.classList.remove('active');
        });
    }

    focusFirstTab() {
        if (this.tabs[0]) this.activateTab(this.tabs[0], true);
    }

    focusLastTab() {
        if (this.tabs[this.tabs.length - 1]) this.activateTab(this.tabs[this.tabs.length - 1], true);
    }

    focusNextTab(currentTab) {
        const index = Array.from(this.tabs).indexOf(currentTab);
        const nextTab = this.tabs[index + 1];
        if (nextTab) this.activateTab(nextTab, true);
    }
    
    focusPrevTab(currentTab) {
        const index = Array.from(this.tabs).indexOf(currentTab);
        const prevTab = this.tabs[index - 1];
        if (prevTab) this.activateTab(prevTab, true);
    }

    determineDelay() {
        let hasDelay = this.tablist && this.tablist.hasAttribute('data-delay');
        let delay = 0;
        if (hasDelay) {
            let delayValue = this.tablist.getAttribute('data-delay');
            if (delayValue) {
                delay = parseInt(delayValue, 10) || 0;
            } else {
                delay = 300;
            }
        }
        return delay;
    }

    focusEvt(event) {
        let target = event.target;
        setTimeout(this.checkTabFocus, this._delay, target);
    }

    checkTabFocus(target) {
        let focused = document.activeElement;
        if (target === focused) {
            this.activateTab(target, false);
        }
    }
}


HTMLElement.prototype.tab = function () {
    return new Tab(this).init();
};
  
	/* ******************* *
* slideUp
* ******************* */
HTMLElement.prototype.slideUp = (target, duration) => {
    target.style.transitionProperty = 'height, margin, padding';
    target.style.transitionDuration = duration + 'ms';
    target.style.boxSizing = 'border-box';
    target.style.height = target.offsetHeight + 'px';
    target.offsetHeight;
    target.style.overflow = 'hidden';
    target.style.height = 0;
    target.style.paddingTop = 0;
    target.style.paddingBottom = 0;
    target.style.marginTop = 0;
    target.style.marginBottom = 0;
    window.setTimeout( () => {
      target.style.display = 'none';
      target.style.removeProperty('height');
      target.style.removeProperty('padding-top');
      target.style.removeProperty('padding-bottom');
      target.style.removeProperty('margin-top');
      target.style.removeProperty('margin-bottom');
      target.style.removeProperty('overflow');
      target.style.removeProperty('transition-duration');
      target.style.removeProperty('transition-property');
    }, duration);
};

/** ****************** *
    * ToggleItem
* * ******************* */
class ToggleItem {
    constructor(params) {
        let defaults = {
            type: "click", // 동작 방식(클릭: click, 마우스 하버: hover)
            duration: "700", // 닫히는 속도(ms)
            close_button: false,
            autoClose: true,
            active: false,
        };
        this.params =  {...defaults, ...params};
        this.isOver = false;
    }
    render (obj) {
    
        this.toggleObj = obj;
        this.toggleTarget = obj.querySelectorAll(".toggle-item");
       
        if(this.params.active) {
            this.openActiveItem();
        }
        switch (this.params.type) {
            case "hover":
                return this.handleHover();
            case "click":
                return this.handleClick();
            default:
                break;
        }
    }
    outEvents = ["mouseleave", "blur", "resize"];
    enterEvents = ["mouseenter", "focus"];
    handleHover () {
        let toggle = this;
        toggle.toggleTarget.forEach(target => {
            if (toggle.params.close_button) {
                toggle.hasCloseBtn(target);
            }

            toggle.eventListener(toggle.outEvents, target, toggle, toggle.handleOut);
            toggle.eventListener(toggle.enterEvents, target, toggle, toggle.handleIn);
        });
    }
    handleClick () {
        let toggle = this;
        toggle.toggleTarget.forEach(target => {
            let title = target.querySelector(".tit");
            title.addEventListener("click", (e) => {
                e.preventDefault();
                toggle.isOver = true;
                toggle.setMenuOn(target);
            });

            if (toggle.params.close_button) {
                toggle.hasCloseBtn(target);
            }
            toggle.eventListener(toggle.outEvents, target, toggle, toggle.handleOut);
            toggle.eventListener(["focus"], target, toggle, toggle.handleIn);
        });
    }
    eventListener (arr, target, toggle, callback) {
        arr.forEach(function (listener) {
            target.addEventListener(listener, (e) => {
                callback(e, toggle, target);
            });
        });
    }
    handleOut (e, toggle, obj) {
        let hasIsOpen = [...toggle.toggleObj.children].filter(item => item.classList.contains("is-open"));
        if(!toggle.isOver && hasIsOpen.length === 0) return;
        clearTimeout(toggle.Timer);
        if (toggle.params.autoClose) {
            toggle.setMenuOut(obj);
        }
    }
    handleIn (e, toggle, obj) {
        clearTimeout(toggle.Timer);
        toggle.isOver = true;
        if (toggle.params.type === "hover" && e.target.classList.contains("tit")) {
            toggle.setMenuOn(obj);
        }
    }
    openActiveItem () {
        let toggle = this;
        toggle.toggleObj.addEventListener("mouseleave", () => {
            toggle.toggleTarget.forEach(target => {
                if(target.classList.contains("active") && !target.classList.contains("is-open")) {
                    clearTimeout(toggle.Timer);
                    toggle.Timer = setTimeout(() => {
                            toggle.openItem(target);
                        },
                        toggle.params.duration
                    );
                }
            })
        });
    }
    setMenuOn (obj) {
        this.isOver = true;
        if (obj.classList.contains("is-open")) {
            this.closeItem(obj);
        } else {
            this.openItem(obj);
        }
    }
    setMenuOut (obj) {
        this.isOver = false;
        this.Timer = setTimeout(
            function () {
                if (this.isOver) return;
                this.closeItem(obj);
            }.bind(this),
            this.params.duration
        );
    }
    hasCloseBtn (obj) {
        let toggle = this;
        let close = obj.querySelector(".close");
        close.addEventListener("click", (e) => {
            e.preventDefault();
            toggle.isOver = true;
            toggle.closeItem(obj);
        });
    }
    openItem (obj) {
        let tit = obj.querySelector(".tit");
        let list = obj.querySelector(".toggle-list");
        let siblings = [...this.toggleTarget].filter(element => {
            return element.classList.contains("is-open");
        });

        obj.classList.add("is-open");
        tit.classList.add("is-open");
        tit.setAttribute("title", "열림");
        list.classList.add("is-open");
        list.slideDown(list, 300);

        if (siblings.length !== 0) {
            this.isOver = true;
            this.closeItem(siblings[0]);
            tit.focus();
        }
    }
    closeItem (obj) {
        let tit = obj.querySelector(".tit");
        let list = obj.querySelector(".toggle-list");
        obj.classList.remove("is-open");
        tit.classList.remove("is-open");
        tit.setAttribute("title", "닫힘");
        if(!this.isOver) tit.focus();
        list.classList.remove("is-open");
        list.slideUp(list, 300);
    }

}

/* ******************* *
* slideDown
* ******************* */
HTMLElement.prototype.slideDown = (target, duration) => {
    target.style.removeProperty('display');
    let display = window.getComputedStyle(target).display;
  
    if (display === 'none')
      display = 'block';

    target.style.display = display;
    let height = target.offsetHeight;
    target.style.overflow = 'hidden';
    target.style.height = 0;
    target.style.paddingTop = 0;
    target.style.paddingBottom = 0;
    target.style.marginTop = 0;
    target.style.marginBottom = 0;
    target.offsetHeight;
    target.style.boxSizing = 'border-box';
    target.style.transitionProperty = "height, margin, padding";
    target.style.transitionDuration = duration + 'ms';
    target.style.height = height + 'px';
    target.style.removeProperty('padding-top');
    target.style.removeProperty('padding-bottom');
    target.style.removeProperty('margin-top');
    target.style.removeProperty('margin-bottom');
    window.setTimeout( () => {
      target.style.removeProperty('height');
      target.style.removeProperty('overflow');
      target.style.removeProperty('transition-duration');
      target.style.removeProperty('transition-property');
    }, duration);
};

HTMLElement.prototype.slideToggle = (target, duration) => {
    if (window.getComputedStyle(target).display === 'none') {
        this.classList.add('is-open');
        return target.slideDown(duration);
    } else {
        this.classList.remove('is-open');
        return target.slideUp(duration);
    }
};

HTMLElement.prototype.slideDownH = function (time, callback) {
    time = time || 500;
    this.style.display = "block";
    this.style.overflow = "hidden";
    this.style.transition = time + "ms ease";
    let width = this.clientWidth + "px";
    this.style.width = "0px";
    setTimeout(() => {
        this.style.width = width;
        if(typeof callback === "function") {
            return callback(this);
        }
    }, 0);
};

HTMLElement.prototype.slideUpH = function (time, callback) {
    time = time || 500;
    this.style.width = "0px";
    setTimeout(() => {
        this.style.width = "";
        this.style.display = "none";
        if(typeof callback === "function") {
            callback(this);
        }
    }, time);
};

HTMLElement.prototype.toggleItems = function (param) {
    return new ToggleItem(param, this).render(this);
};

																																												                                                                                                                      