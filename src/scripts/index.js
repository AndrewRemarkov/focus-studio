'use strict'

/* Burger Button */
class BurgerOverlay {
  selectors = {
    root: '[data-js--menu-overlay]',
    burgerButton: '[data-js-menu-burger-button]',
    burgerMenuList: '[data-js-menu-list]',
  }

  stateClasses = {
    isOpen: 'is-open',
    isLock: 'is-lock',
  }

  constructor() {
    this.rootElement = document.querySelector(this.selectors.root)
    this.burgerButtonElement = this.rootElement.querySelector(this.selectors.burgerButton)
    this.burgerMenuListElement = this.rootElement.querySelector(this.selectors.burgerMenuList)

    this.bindEvents()
  }

  burgerMenuToggle = () => {
    this.burgerMenuListElement.classList.toggle(this.stateClasses.isOpen)
    document.documentElement.classList.toggle((this.stateClasses.isLock))
  }

  bindEvents() {
    this.burgerButtonElement.addEventListener('click', this.burgerMenuToggle)
  }
}

new BurgerOverlay()

/* Swiper Slider */
const rootSelector = '[data-js-slider]'

class Slider {
  selectors = {
    root: rootSelector,
    swiper: '[data-js-slider-swiper]',
    previousButton: '[data-js-slider-previous-button]',
    nextButton: '[data-js-slider-next-button]',
  }

  constructor(rootElement) {
    this.rootElement = rootElement
    this.swiperElement = this.rootElement.querySelector(this.selectors.swiper)
    this.previousButtonElement = this.swiperElement.querySelector(this.selectors.previousButton)
    this.nextButtonElement = this.swiperElement.querySelector(this.selectors.nextButton)

    this.init()
  }

  init() {
    new Swiper(this.swiperElement, {
      slidesPerView: 3,
      slidesPerGroup: 3,
      spaceBetween: 20,
      navigation: {
        prevEl: this.previousButtonElement,
        nextEl: this.nextButtonElement,
      },
      breakpoints: {
        0: {
          slidesPerView: 1,
          slidesPerGroup: 1,
          spaceBetween: 10,
        },
        768: {
          slidesPerView: 2,
          slidesPerGroup: 2,
        },
        1300: {
          spaceBetween: 20,
        },
      }
    })
  }
}

class SliderCollection {
  constructor() {
    this.init()
  }

  init() {
    document.querySelectorAll(rootSelector).forEach((element) => {
      new Slider(element)
    })
  }
}

new SliderCollection()