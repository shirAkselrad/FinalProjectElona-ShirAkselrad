//useStatusDropdown.js
//responsible for positioning the status dropdown outside the table.

import { useRef, useLayoutEffect } from "react";

//calculate the dropdown position
function getDropdownPosition(button, menu) {
  const rect = button.getBoundingClientRect();
  const gap = 6;
  const margin = 8;
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = window.innerHeight;

  const left = Math.max(
    margin,
    Math.min(rect.left, viewportWidth - menu.offsetWidth - margin),
  );

  const below = rect.bottom + gap;
  const above = rect.top - menu.offsetHeight - gap;
  const top =
    below + menu.offsetHeight <= viewportHeight - margin ? below : above;

  return { left, top: Math.max(margin, top) };
}

//position the dropdown next to the status button
function positionDropdown(button, menu) {
  const { left, top } = getDropdownPosition(button, menu);

  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
  menu.style.visibility = "visible";
}

//close the dropdown when scrolling or resizing
function registerDropdownEvents(closeDropdown, menu) {
  function handleScroll(event) {
    if (event.target !== menu) closeDropdown();
  }

  window.addEventListener("scroll", handleScroll, true);
  window.addEventListener("resize", closeDropdown);

  return () => {
    window.removeEventListener("scroll", handleScroll, true);
    window.removeEventListener("resize", closeDropdown);
  };
}

//manage the status dropdown position
function useStatusDropdown(isOpen, optionCount, setOpenStatusOrderId) {
  const buttonRef = useRef(null);
  const dropdownRef = useRef(null);

  useLayoutEffect(() => {
    if (!isOpen || !buttonRef.current || !dropdownRef.current) return;

    positionDropdown(buttonRef.current, dropdownRef.current);

    return registerDropdownEvents(
      () => setOpenStatusOrderId(null),
      dropdownRef.current,
    );
  }, [isOpen, optionCount, setOpenStatusOrderId]);

  return { buttonRef, dropdownRef };
}

export default useStatusDropdown;
