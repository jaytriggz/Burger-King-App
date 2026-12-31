import React from "react";
import classes from "./BuildControl.module.css";

function BuildControl({ addDisabled, count, description, label, max, onAdd, onRemove, price, symbol }) {
  return (
    <div className={classes.row}>
      <div aria-hidden="true" className={classes.icon}>{symbol}</div>
      <div className={classes.details}>
        <strong>{label}</strong>
        <span>{description} · +{price}</span>
      </div>
      {/* FEATURE: Limit buttons. Disable removal at zero and addition at the cap. */}
      <div className={classes.stepper}>
        <button aria-label={`Remove ${label}`} disabled={count === 0} onClick={onRemove} type="button">−</button>
        <output aria-label={`${label} count`}>{count}</output>
        <button aria-label={`Add ${label}`} disabled={addDisabled || count === max} onClick={onAdd} type="button">+</button>
      </div>
    </div>
  );
}

export default BuildControl;
