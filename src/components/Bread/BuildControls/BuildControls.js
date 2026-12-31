import React from "react";
import { INGREDIENTS, MAX_PER_INGREDIENT, MAX_TOTAL_LAYERS, formatPrice } from "../../../data/burger";
import BuildControl from "./BuildControl/BuildControl";
import classes from "./BuildControls.module.css";

function BuildControls({ ingredients, onAdd, onRemove, totalCount }) {
  return (
    <div className={classes.list}>
      {INGREDIENTS.map(({ description, label, priceCents, symbol, type }) => (
        <BuildControl
          count={ingredients[type]}
          description={description}
          key={type}
          label={label}
          max={MAX_PER_INGREDIENT}
          addDisabled={totalCount >= MAX_TOTAL_LAYERS}
          onAdd={() => onAdd(type)}
          onRemove={() => onRemove(type)}
          price={formatPrice(priceCents)}
          symbol={symbol}
        />
      ))}
    </div>
  );
}

export default BuildControls;
