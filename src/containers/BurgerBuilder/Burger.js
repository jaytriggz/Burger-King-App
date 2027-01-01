import React, { useEffect, useRef, useState } from "react";
import Bread from "../../components/Bread/Bread";
import BuildControls from "../../components/Bread/BuildControls/BuildControls";
import {
  BASE_PRICE_CENTS,
  INGREDIENTS,
  MAX_PER_INGREDIENT,
  MAX_TOTAL_LAYERS,
  calculatePrice,
  formatPrice,
  ingredientCount,
} from "../../data/burger";

const emptyBurger = () =>
  Object.fromEntries(INGREDIENTS.map(({ type }) => [type, 0]));

// FEATURE: Recipe review. The dialog lists selected layers and their estimated total.
function OrderPreview({ ingredients, total, onClose }) {
  const closeButton = useRef(null);
  const keepBuildingButton = useRef(null);
  const chosenIngredients = INGREDIENTS.filter(
    ({ type }) => ingredients[type] > 0
  );

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeButton.current?.focus();

    const handleDialogKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;

      if (event.shiftKey && document.activeElement === closeButton.current) {
        event.preventDefault();
        keepBuildingButton.current?.focus();
      } else if (!event.shiftKey && document.activeElement === keepBuildingButton.current) {
        event.preventDefault();
        closeButton.current?.focus();
      }
    };

    window.addEventListener("keydown", handleDialogKey);
    return () => {
      window.removeEventListener("keydown", handleDialogKey);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        aria-labelledby="order-title"
        aria-modal="true"
        className="order-modal"
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
      >
        <button
          aria-label="Close build summary"
          className="modal-close"
          onClick={onClose}
          ref={closeButton}
          type="button"
        >
          ×
        </button>
        <span className="eyebrow">Your recipe</span>
        <h2 id="order-title">Looking good.</h2>
        <p>Here is everything in your custom burger.</p>
        <div className="receipt-line">
          <span>Toasted bun</span>
          <strong>{formatPrice(BASE_PRICE_CENTS)}</strong>
        </div>
        {chosenIngredients.map(({ label, priceCents, type }) => (
          <div className="receipt-line" key={type}>
            <span>{label} × {ingredients[type]}</span>
            <strong>{formatPrice(priceCents * ingredients[type])}</strong>
          </div>
        ))}
        <div className="receipt-total">
          <span>Estimated total</span>
          <strong>{formatPrice(total)}</strong>
        </div>
        <p className="demo-note">
          This is a portfolio demo. No order or payment is submitted.
        </p>
        <button className="primary-button full-width" onClick={onClose} ref={keepBuildingButton} type="button">
          Keep building
        </button>
      </section>
    </div>
  );
}

function Burger() {
  const [ingredients, setIngredients] = useState(emptyBurger);
  const [showOrder, setShowOrder] = useState(false);
  const count = ingredientCount(ingredients);
  // FEATURE: Live price. Derive it from the recipe instead of storing a second value.
  const total = calculatePrice(ingredients);

  // FEATURE: Ingredient limits. Stop at ten layers and clamp each type to five.
  const changeIngredient = (type, amount) => {
    setIngredients((current) => {
      if (amount > 0 && ingredientCount(current) >= MAX_TOTAL_LAYERS) return current;
      return {
        ...current,
        [type]: Math.max(0, Math.min(MAX_PER_INGREDIENT, current[type] + amount)),
      };
    });
  };

  // FEATURE: Start over. Clear the recipe and dismiss the review dialog.
  const resetBurger = () => {
    setIngredients(emptyBurger());
    setShowOrder(false);
  };

  return (
    <>
      <section className="intro">
        <div>
          <span className="eyebrow">The burger builder</span>
          <h1>Your burger, your rules.</h1>
          <p>
            Stack your favourites, see every layer come together, and make a
            recipe that is all yours.
          </p>
        </div>
        <div className="intro-stamp" aria-hidden="true">
          <span>Fresh ideas</span>
          <strong>made to order</strong>
        </div>
      </section>

      <section aria-label="Build your burger" className="builder-grid" id="builder">
        <div className="preview-card">
          <div className="card-heading">
            <div>
              <span className="eyebrow">01 / The preview</span>
              <h2>Meet your masterpiece</h2>
            </div>
            <span className="live-badge"><span /> Live preview</span>
          </div>
          <Bread ingredients={ingredients} />
          <div className="preview-caption">
            <span>{count === 0 ? "A blank canvas" : `${count} tasty layer${count === 1 ? "" : "s"}`}</span>
            <span>Built by you · made for fun</span>
          </div>
        </div>

        <div className="controls-card">
          <div className="card-heading">
            <div>
              <span className="eyebrow">02 / The good stuff</span>
              <h2>Choose your layers</h2>
            </div>
            <button className="reset-button" onClick={resetBurger} type="button" disabled={count === 0}>
              Start over
            </button>
          </div>
          <p className="controls-intro">Add up to {MAX_PER_INGREDIENT} of each ingredient and {MAX_TOTAL_LAYERS} layers in total. Your price updates as you build.</p>
          <BuildControls
            ingredients={ingredients}
            totalCount={count}
            onAdd={(type) => changeIngredient(type, 1)}
            onRemove={(type) => changeIngredient(type, -1)}
          />
          <div className="checkout-panel">
            <div>
              <span>Estimated total</span>
              <strong aria-live="polite">{formatPrice(total)}</strong>
              <small>Demo pricing in CAD</small>
            </div>
            <button
              className="primary-button"
              disabled={count === 0}
              onClick={() => setShowOrder(true)}
              type="button"
            >
              Review my build <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </section>

      <section className="how-it-works" id="how-it-works">
        <div>
          <span className="eyebrow">Made simple</span>
          <h2>A little more of what you love.</h2>
        </div>
        <p>Tap + to add a layer, − to take one away, and review your finished recipe whenever you are ready.</p>
      </section>

      {showOrder && (
        <OrderPreview
          ingredients={ingredients}
          onClose={() => setShowOrder(false)}
          total={total}
        />
      )}
    </>
  );
}

export default Burger;
