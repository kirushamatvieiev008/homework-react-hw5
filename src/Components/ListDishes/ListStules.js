import styled from "styled-components";

const List = styled.ul`
  display: flex;
  gap: 50px;
  padding: 0;
  list-style: none;
  background-color: rgb(255, 227, 167);
  align-items: center;
`;

const Item = styled.li`
    display: flex;
    flex-direction: column;
    gap: 5px;
    align-items: center;
`

const Image = styled.img`
  width: 150px;
  border-radius: 5px;
`;

const DescriptionList = styled.ul`
  padding: 0;
  display: flex;
  justify-content: space-around;
  width: 100%;
  list-style: none;
  background-color: rgb(255, 255, 255);
`;

// const itemDescription = styled.li`
//     background-color: ;
// `

// const dishName = styled.h3`

// `

const DifficultyList = styled.ul`
    height: 70px;
    display: flex;
    align-items: center;
    gap: 30px;
    /* padding: 0; */
    padding: 0 10px;
    list-style: none;
    background-color: white;
`

const ItemsDifficulty = styled.li`
  background-color: rgb(255, 227, 167);
  padding: 5px 3px;
  border-radius: 10px;

`;

const ItemsDifficultyOrdered = styled.li`
  background-color: rgb(255, 128, 69);
  padding: 5px 3px;
  border-radius: 10px;

`;

const HardItem = styled.li`
  background-color: rgb(167, 74, 74);
`



export default {List, Item, Image, DescriptionList, DifficultyList, ItemsDifficulty, HardItem, ItemsDifficultyOrdered};