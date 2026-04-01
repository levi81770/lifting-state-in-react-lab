// src/components/BurgerStack/BurgerStack.jsx
import Ingredient from "../Ingredient/Ingredient";
const BurgerStack = (props) => {
  const parentComponent = 'burgerStack'

  return <ul>
    {!props.ingredients.length ? <p>No Ingredients</p> : null}
    {props.ingredients.map((ingredient, index) => (
      <Ingredient key={index} ingredient={ingredient} index={index} removeFromBurger={props.removeFromBurger} parentComponent={parentComponent} />
    ))}
  </ul>;
};

export default BurgerStack;
