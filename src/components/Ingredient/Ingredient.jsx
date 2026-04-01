import React from 'react'
import BurgerStack from '../BurgerStack/BurgerStack'
import IngredientList from '../IngredientList/IngredientList'

const Ingredient = (props) => {
  // const this == BurgerStack ? BurgerStack : IngredientList 

  return (
    <li key={props.index} style={{ backgroundColor: props.ingredient.color }}>
      {props.ingredient.name}
      {props.parentComponent === 'burgerStack' ? 
        <button onClick={() => props.removeFromBurger(props.index)}>x</button> : 
        <button onClick={() => props.addToBurger(props.ingredient)}>+</button> 
      }
      {/* <button onClick={() => props.removeFromBurger(props.index)}>x</button> */}
    </li>
  )
}

export default Ingredient