const menuBtn = document.getElementById("menu-btn");
const sideMenu = document.getElementById("side-menu");
let overlay = document.getElementById("overlay");
const closeBtn = document.querySelector(".closebtn");

const serviceCards = document.querySelectorAll(".service-card");
const serviceModal = document.getElementById("service-modal");
const serviceModalClose = document.getElementById("service-modal-close");
const serviceModalTitle = document.getElementById("service-modal-title");
const serviceModalDescription = document.getElementById("service-modal-description");
const serviceModalMainImage = document.getElementById("service-modal-main-image");
const serviceModalFeatures = document.getElementById("service-modal-features");
const serviceModalThumbs = document.getElementById("service-modal-thumbs");

const serviceDetails = {
    "custom-closets": {
        title: "Custom Closets",
        description: "Built-to-fit closet solutions designed for clean storage and daily convenience.",
        images: ["/images/services/custom-closets.png"],
        features: ["Walk-in and reach-in closet designs", "Soft-close drawers and hardware", "Optimized shelf and hanging layout"]
    },
    "kitchen-cabinets": {
        title: "Kitchen & Custom Cabinets",
        description: "Premium cabinet systems crafted for beauty, durability, and maximum storage.",
        images: ["/images/services/professional/Kitchen&cabin%20copy.jpg"],
        features: ["Custom kitchen cabinet design", "Bathroom and laundry cabinetry", "High-quality materials and finishes"]
    },
    "tv-media-walls": {
        title: "TV Units / Media Walls",
        description: "Modern media walls that integrate storage, style, and cable management.",
        images: ["/images/services/professional/TvUnit.jpeg", "/images/services/professional/TvUnit2.jpeg"],
        features: ["Floating and built-in media units", "Hidden cable routing", "Custom shelves and accent lighting prep"]
    },
    "feature-walls": {
        title: "Feature Walls",
        description: "Signature feature walls that add depth and character to any room.",
        images: ["/images/services/professional/FeatureWall.jpeg"],
        features: ["Slat wall and geometric styles", "Paint-ready and stain-grade finishes", "Tailored designs to match interior themes"]
    },
    "fireplace-mantels": {
        title: "Fireplace Mantels",
        description: "Custom mantel installations that elevate your fireplace with timeless detail.",
        images: ["/images/services/professional/Fireplace%20Mantels.png"],
        features: ["Modern and classic mantel options", "Built to fit existing fireplaces", "Durable craftsmanship for long life"]
    },
    "wainscoting-paneling": {
        title: "Wainscoting & Decorative Paneling",
        description: "Elegant paneling systems that bring texture and value to interior walls.",
        images: ["/images/services/professional/Wainscoting%20%26%20Decorative%20Paneling.png"],
        features: ["Traditional and contemporary profiles", "Hallway, living room, and stair applications", "Precision install with clean finishing"]
    },
    "coffered-ceilings": {
        title: "Coffered Ceilings",
        description: "Architectural ceiling details designed to add depth and luxury.",
        images: ["/images/services/professional/Coffered%20Ceilings.png"],
        features: ["Custom beam layout planning", "Seamless integration with room dimensions", "Paint-grade and stain-grade options"]
    },
    "murphy-beds": {
        title: "Murphy Beds",
        description: "Space-saving beds with smooth operation and integrated cabinetry.",
        images: ["/images/services/professional/Murphy%20Beds.png"],
        features: ["Single, double, and queen configurations", "Safe lift mechanisms", "Combined storage and desk options"]
    },
    "door-installation": {
        title: "Door Installation",
        description: "Expert installation for interior and exterior doors with level alignment, smooth swing, and refined trim finishing.",
        images: ["/images/services/professional/door-installation-main.svg"],
        features: [
            { label: "Barn Door", image: "/images/services/door-types/barn-door.svg" },
            { label: "Double Barn Door", image: "/images/services/door-types/double-barn-door.svg" },
            { label: "Bi-pass Door", image: "/images/services/door-types/bi-pass-door.svg" },
            { label: "Bi-fold Door", image: "/images/services/door-types/bi-fold-door.svg" },
            { label: "Hidden Door", image: "/images/services/door-types/hidden-door.svg" },
            { label: "Pocket Door", image: "/images/services/door-types/pocket-door.svg" },
            { label: "Double Pocket Doors", image: "/images/services/door-types/double-pocket-doors.svg" },
            { label: "Commercial Metal Door", image: "/images/services/door-types/commercial-metal-door.svg" },
            { label: "Fireproof Door", image: "/images/services/door-types/fireproof-door.svg" },
            { label: "Egress Door", image: "/images/services/door-types/egress-door.svg" }
        ]
    },
    "baseboard": {
        title: "Baseboard",
        description: "Clean and accurate baseboard installation that completes each room with crisp architectural lines.",
        images: ["/images/services/professional/baseboard-main.svg"],
        features: ["MDF, wood, and paint-grade options", "Mitered corners and seamless joints", "Caulking and paint-ready finishing"]
    },
    "window-casing": {
        title: "Window Casing",
        description: "Detailed window casing work that frames openings beautifully and ties your interior style together.",
        images: ["/images/services/professional/window-casing-main.svg"],
        features: ["Modern and traditional casing profiles", "Precise corner and reveal alignment", "Stain-grade and paint-grade execution"]
    },
    "wainscoting": {
        title: "Wainscoting",
        description: "Timeless wall detailing installed with accuracy for balanced proportions and premium character.",
        images: ["/images/services/professional/wainscoting-main.svg"],
        features: ["Chair rail and panel molding systems", "Custom heights for each room", "Refined finishing and clean transitions"]
    },
    "paneling": {
        title: "Paneling",
        description: "Decorative wall panel systems that bring texture, depth, and a custom-built interior aesthetic.",
        images: ["/images/services/professional/paneling-main.svg"],
        features: ["Grid, shaker, and geometric panel styles", "Feature wall design support", "Smooth preparation for final paint"]
    },
    "coffered-ceiling": {
        title: "Coffered Ceiling",
        description: "Architectural ceiling designs built to elevate space and create a polished, high-end finish.",
        images: ["/images/services/coffered-ceilings.svg"],
        features: ["Custom coffer layout and spacing", "Integrated with lighting plans", "Detailed trim for a luxury look"]
    },
    "cabinets": {
        title: "Cabinets",
        description: "Functional and elegant cabinetry solutions built around your storage and design goals.",
        images: ["/images/services/professional/Kitchen&cabin.png"],
        features: ["Kitchen, vanity, and utility cabinetry", "Hardware and finish customization", "Built for long-term durability"]
    }
};

if (sideMenu && !overlay) {
    overlay = document.createElement("div");
    overlay.id = "overlay";
    overlay.className = "menu-overlay";
    document.body.appendChild(overlay);
}

const openMenu = function () {
    if (!sideMenu) {
        return;
    }
    sideMenu.classList.add("open");
    if (overlay) {
        overlay.classList.add("active");
    }
    document.body.style.overflow = "hidden";
};

const closeMenu = function () {
    if (!sideMenu) {
        return;
    }
    sideMenu.classList.remove("open");
    if (overlay) {
        overlay.classList.remove("active");
    }
    document.body.style.overflow = "";
};

// Open menu
if (menuBtn && sideMenu) {
    menuBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        openMenu();
    });
}

// Close menu (X button)
if (closeBtn && sideMenu) {
    closeBtn.addEventListener("click", closeMenu);
}

// Close on overlay click
if (overlay && sideMenu) {
    overlay.addEventListener("click", closeMenu);
}

// Close on outside click
if (menuBtn && sideMenu) {
    document.addEventListener("click", function (e) {
        if (
            sideMenu.classList.contains("open") &&
            !sideMenu.contains(e.target) &&
            !menuBtn.contains(e.target)
        ) {
            closeMenu();
        }
    });
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && sideMenu && sideMenu.classList.contains("open")) {
        closeMenu();
    }
});

// Prevent closing when clicking inside menu
if (sideMenu) {
    sideMenu.addEventListener("click", function (e) {
        e.stopPropagation();
    });
}

// Header scroll effect
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 50);
    }
});

if (serviceModal && serviceModalClose && serviceModalTitle && serviceModalDescription && serviceModalMainImage && serviceModalFeatures) {
    const setActiveModalImage = function (imagePath, detailsTitle) {
        serviceModalMainImage.src = imagePath;
        serviceModalMainImage.alt = `${detailsTitle} project photo`;
    };

    const renderModalThumbs = function (imagePaths, detailsTitle) {
        if (!serviceModalThumbs) {
            return;
        }

        serviceModalThumbs.innerHTML = "";

        if (!imagePaths || imagePaths.length <= 1) {
            return;
        }

        imagePaths.forEach(function (imagePath, index) {
            const thumbButton = document.createElement("button");
            thumbButton.type = "button";
            thumbButton.className = `service-modal-thumb${index === 0 ? " is-active" : ""}`;
            thumbButton.setAttribute("aria-label", `Show ${detailsTitle} image ${index + 1}`);

            const thumbImage = document.createElement("img");
            thumbImage.src = imagePath;
            thumbImage.alt = `${detailsTitle} thumbnail ${index + 1}`;

            thumbButton.appendChild(thumbImage);
            thumbButton.addEventListener("click", function () {
                setActiveModalImage(imagePath, detailsTitle);
                const allThumbs = serviceModalThumbs.querySelectorAll(".service-modal-thumb");
                allThumbs.forEach(function (thumb) {
                    thumb.classList.remove("is-active");
                });
                thumbButton.classList.add("is-active");
            });

            serviceModalThumbs.appendChild(thumbButton);
        });
    };

    const openServiceModal = function (serviceKey) {
        const details = serviceDetails[serviceKey];
        if (!details) {
            return;
        }

        serviceModalTitle.textContent = details.title;
        serviceModalDescription.textContent = details.description;
        serviceModalFeatures.innerHTML = "";

        const imagePaths = details.images && details.images.length > 0 ? details.images : ["/images/Home.png"];
    setActiveModalImage(imagePaths[0], details.title);
    renderModalThumbs(imagePaths, details.title);

        details.features.forEach(function (feature) {
            const li = document.createElement("li");

            if (typeof feature === "string") {
                li.textContent = feature;
                serviceModalFeatures.appendChild(li);
                return;
            }

            const featureButton = document.createElement("button");
            featureButton.type = "button";
            featureButton.className = "service-modal-feature-btn";
            featureButton.textContent = feature.label;
            featureButton.setAttribute("aria-label", `Show ${feature.label} image`);

            featureButton.addEventListener("click", function () {
                setActiveModalImage(feature.image, feature.label);
                const allThumbs = serviceModalThumbs ? serviceModalThumbs.querySelectorAll(".service-modal-thumb") : [];
                allThumbs.forEach(function (thumb) {
                    thumb.classList.remove("is-active");
                });

                const allFeatureButtons = serviceModalFeatures.querySelectorAll(".service-modal-feature-btn");
                allFeatureButtons.forEach(function (button) {
                    button.classList.remove("is-active");
                });
                featureButton.classList.add("is-active");
            });

            li.appendChild(featureButton);
            serviceModalFeatures.appendChild(li);
        });

        serviceModal.classList.add("open");
        serviceModal.setAttribute("aria-hidden", "false");
    };

    const closeServiceModal = function () {
        serviceModal.classList.remove("open");
        serviceModal.setAttribute("aria-hidden", "true");
    };

    serviceCards.forEach(function (card) {
        card.addEventListener("click", function () {
            openServiceModal(card.dataset.service);
        });

        card.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openServiceModal(card.dataset.service);
            }
        });
    });

    serviceModalClose.addEventListener("click", closeServiceModal);

    serviceModal.addEventListener("click", function (event) {
        if (event.target === serviceModal) {
            closeServiceModal();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && serviceModal.classList.contains("open")) {
            closeServiceModal();
        }
    });
}

const imageModal = document.getElementById("image-modal");
const imageModalClose = document.getElementById("image-modal-close");
const imageModalImage = document.getElementById("image-modal-image");
const whyImage = document.querySelector(".why-image");

if (imageModal && imageModalClose && imageModalImage && whyImage) {
    let modalTimeout;

    const openImageModal = function () {
        clearTimeout(modalTimeout);
        imageModalImage.src = "/images/Trizone_Standards.png";
        imageModalImage.alt = "The Trizone Standard image";
        imageModal.classList.add("open");
        imageModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    };

    const closeImageModal = function () {
        modalTimeout = setTimeout(() => {
            imageModal.classList.remove("open");
            imageModal.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";
        }, 300); // 300ms delay
    };

    whyImage.addEventListener("mouseenter", openImageModal);
    whyImage.addEventListener("mouseleave", closeImageModal);
    imageModal.addEventListener("mouseenter", () => clearTimeout(modalTimeout)); // Keep open if hovering modal
    imageModal.addEventListener("mouseleave", closeImageModal);

    whyImage.addEventListener("focus", openImageModal);
    whyImage.addEventListener("blur", closeImageModal);

    imageModalClose.addEventListener("click", closeImageModal);
    imageModal.addEventListener("click", function (event) {
        if (event.target === imageModal) {
            closeImageModal();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && imageModal.classList.contains("open")) {
            closeImageModal();
        }
    });
}

const imagePreviewTriggers = document.querySelectorAll(".image-preview-trigger");

if (imageModal && imageModalClose && imageModalImage && imagePreviewTriggers.length > 0) {
    const openPreviewModal = function (trigger) {
        const imagePath = trigger.dataset.previewSrc || trigger.getAttribute("src");
        imageModalImage.src = imagePath;
        imageModalImage.alt = trigger.getAttribute("alt") || "Image preview";
        imageModal.classList.add("open");
        imageModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    };

    const closePreviewModal = function () {
        imageModal.classList.remove("open");
        imageModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    };

    imagePreviewTriggers.forEach(function (trigger) {
        trigger.addEventListener("click", function () {
            openPreviewModal(trigger);
        });

        trigger.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openPreviewModal(trigger);
            }
        });
    });

    imageModalClose.addEventListener("click", closePreviewModal);
    imageModal.addEventListener("click", function (event) {
        if (event.target === imageModal) {
            closePreviewModal();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && imageModal.classList.contains("open")) {
            closePreviewModal();
        }
    });
}
