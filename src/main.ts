const unitsButton = document.getElementById("unitsButton") as HTMLButtonElement;
const unitsDropdown = document.getElementById("unitsDropdown") as HTMLElement;

if (unitsButton && unitsDropdown) {
  const openMenu = () => {
    unitsDropdown.classList.add("open");
    unitsButton.setAttribute("aria-expanded", "true");
    unitsDropdown.setAttribute("aria-hidden", "false");
  };

  const closeMenu = () => {
    unitsDropdown.classList.remove("open");
    unitsButton.setAttribute("aria-expanded", "false");
    unitsDropdown.setAttribute("aria-hidden", "true");
  };

  unitsButton.addEventListener("click", (e) => {
    const isOpen = unitsDropdown.classList.contains("open");
    if (isOpen) closeMenu();
    else openMenu();
    e.stopPropagation();
  });

  document.addEventListener("click", (e) => {
    if (
      !unitsDropdown.contains(e.target as Node) &&
      !unitsButton.contains(e.target as Node)
    ) {
      closeMenu();
    }
  });
}
