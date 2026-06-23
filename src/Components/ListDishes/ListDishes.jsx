import Style from "./ListStules"


export const ListDishes = ({dishes}) => {
    return (
        <Style.List>
            {dishes.map(dish => {
                return (
                    <Style.Item>
                        <Style.Image src={dish.image} alt="#" />
                        <h3>{dish.name}</h3>
                        <p>{dish.recipe}</p>
                        <Style.DescriptionList>
                            <li>minutes: {dish.minutesToCook}</li>
                            <li>servings: {dish.servings}</li>
                            <li>calories: {dish.calories}</li>
                        </Style.DescriptionList>
                        <Style.DifficultyList>
                            {dish.difficulty === 0 ? <Style.ItemsDifficultyOrdered>Easy</Style.ItemsDifficultyOrdered> : <Style.ItemsDifficulty>Easy</Style.ItemsDifficulty>}
                            {dish.difficulty === 1 ? <Style.ItemsDifficultyOrdered>Medium</Style.ItemsDifficultyOrdered> : <Style.ItemsDifficulty>Medium</Style.ItemsDifficulty>}
                            {dish.difficulty === 2 ? <Style.ItemsDifficultyOrdered>Hard</Style.ItemsDifficultyOrdered> : <Style.ItemsDifficulty>Hard</Style.ItemsDifficulty>}

                        </Style.DifficultyList>
                    </Style.Item>
                )
            })}
        </Style.List>
    )
}