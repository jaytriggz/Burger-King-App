import React from "react";
import { INGREDIENTS, ingredientCount } from "../../data/burger";
import BurgerIngredient from "./BurgerIngredient/BurgerIngredient";
import classes from "./Bread.module.css";

function Bread({ ingredients }) {
  // FEATURE: Live burger preview. One visual layer is rendered per selected item.
  const layers = INGREDIENTS.flatMap(({ type }) =>
    Array.from({ length: ingredients[type] }, (_, index) => (
      <BurgerIngredient key={`${type}-${index}`} type={type} />
    ))
  );
  const count = ingredientCount(ingredients);

  return (
    <div className={classes.stage}>
      <div
        aria-label={count === 0 ? "Plain burger bun" : `Burger with ${count} ingredient ${count === 1 ? "layer" : "layers"}`}
        className={classes.burger}
        role="img"
      >
        <BurgerIngredient type="bread-top" />
        {layers.length > 0 ? layers : <div className={classes.emptyLayer}>Your first layer goes here</div>}
        <BurgerIngredient type="bread-bottom" />
      </div>
      <div aria-hidden="true" className={classes.shadow} />
    </div>
  );
}

export default Bread;
