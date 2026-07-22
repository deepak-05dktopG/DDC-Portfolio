import React from "react";
import { NavLink } from "react-router-dom";
import { X } from "lucide-react";
import "./bubble-menu.css";

export default function BubbleMenu({ items, onClose }) {
  const rotations = [-8, 5, 8, -6, 4, -4];

  return (
    <div
      className="bubble-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      <button
        type="button"
        className="bubble-menu__backdrop"
        onClick={onClose}
        aria-label="Close menu"
      />

      <div className="bubble-menu__panel">
        <div className="bubble-menu__panel-bg" aria-hidden="true" />

        <button
          type="button"
          className="bubble-menu__close"
          onClick={onClose}
          aria-label="Close menu"
        >
          <X size={18} />
        </button>

        <div className="bubble-menu__bubbles" role="navigation" aria-label="Primary">
          {items.map((item, i) => (
            <div
              key={item.name}
              style={{ transform: `rotate(${rotations[i % rotations.length]}deg)` }}
            >
              <NavLink
                to={item.path}
                onClick={onClose}
                className="bubble-menu__bubble"
              >
                <span className="bubble-menu__label">{item.name}</span>
              </NavLink>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
