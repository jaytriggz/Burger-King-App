import React from "react";
import PropTypes from "prop-types";
import classes from "./BurgerIngredient.module.css";

const ingredientClasses = {
  "bread-bottom": classes.BreadBottom,
  "bread-top": classes.BreadTop,
  meat: classes.Meat,
  bacon: classes.Bacon,
  cheese: classes.Cheese,
  salad: classes.Salad,
};

function BurgerIngredient({ type }) {
  if (!ingredientClasses[type]) return null;

  return (
    <div aria-hidden="true" className={ingredientClasses[type]}>
      {type === "bread-top" && <span className={classes.Seeds} />}
    </div>
  );
}

BurgerIngredient.propTypes = { type: PropTypes.string.isRequired };

export default BurgerIngredient;
