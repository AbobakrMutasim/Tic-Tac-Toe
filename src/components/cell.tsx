import {Dispatch , SetStateAction} from "react";
type Cellprops ={
    id: number
    go: string;
    setGo: Dispatch<SetStateAction<string>>;
    cells: string[] ;
    setCells: Dispatch<SetStateAction<string[]>> ;
    cell : string;
    winningMessage: string;

}
const Cell = ({ go, setGo , id , cells , setCells , cell , winningMessage }: Cellprops ) => {
    const handleClick = (e) => {
        if (winningMessage) {
            return;
        }
        const notTaken = !cells[id]

        if(notTaken){
            if(go === "circle"){
               handleCellChange("circle")
               setGo("cross")

            } else if (go === "cross"){
                handleCellChange("cross")
                setGo("circle")

            }

        }

       

    }

    const handleCellChange = (cellToChange: string) => {
        let copyCells = [...cells]
        copyCells[id] = cellToChange
        setCells(copyCells)
    }
    return <div className="square" onClick={handleClick}>
        <div className= {cell}> {cell ? (cell === "circle" ? (<img src="/circle.svg" alt="circle"></img>) : (<img src="/cross.svg" alt="cross"></img>) ) : ("") }</div>
    </div>;

};
export default Cell;