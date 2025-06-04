import React, {useState, useEffect} from 'react'
import "./App1.css"
const App1 = () => {
    const boxLength = 3
    const [boxes,setBoxes] = useState(
        new Array(boxLength).fill(
            new Array(boxLength).fill(null)
        )
    )
    const [flag, setFlag] = useState(true)
    const [winner, setWinner] = useState(null)

    const handleClick = (i, index, val) => {
        if(boxes[i][index]) return
        if(winner) return
        const value = flag ? "X" : "O"
        let lost = true;
        setBoxes( prev => {
                    let copy = JSON.parse(JSON.stringify(prev))
                    copy[i][index] = value
                    if(checkWinner(i, index, copy)){
                        setWinner(value)
                        lost = false
                    }
                    return copy
                })
        if(lost){
            setFlag(prev => !prev)
        }
    }

    const Box =({i, index, val}) => {
        return <div 
                    className={`box`}
                    onClick = {
                        ()=>{
                           handleClick(i, index, val) 
                        }
                    }
                    style={{
                        textAlign: "center",
                    }}
                >
                    {val ? val : ""}
                </div>
    }

    const checkWinner = (i, index, list) => {
        const slantIndexes = [['00','11','22'],['02','11','20']]
        let flag =  false
        const commonCheckRC = (i, index) => {
            //slanting check
            slantIndexes.forEach(arr => {
                for(let val of arr ){
                    if(val === `${i}${index}`){
                        let curr = list[i][index]
                        let count =0
                        arr.forEach(val => {
                            let [x,y] = val.split("")
                            if(list[x][y] === curr){
                                count++
                            }
                        })
                        if(count === boxLength){
                            flag = true
                        }
                    }
                }
            })

            //row check
            let curr = list[i][index]
            let count =0
            list[i].forEach(val => {
                if(val === curr){
                    count++
                }
            })
            if(count === boxLength){
                flag = true
            }
            // col check
            count = 0
            list.forEach( arr => {
                if(curr === arr[index]){
                    count ++
                }
            })
            if(count === boxLength){
                flag = true
            }

            return flag
        }
        return commonCheckRC(i, index)
    }
    let currValue = flag ? "X" : "O"
    let message = winner ? `Player ${currValue} wins !!` :`Player ${currValue}`
  return (
    <div
        className={`container`}

    >
        <span
            style={{
                display: "inline-block",
                marginBottom: "20px",
            }}
        >
            {message}
        </span>

        {
            boxes.map((arr,i) => {
                return <div
                    key ={i}
                    className={'row'}
                >
                    {
                        arr.map((val, index) => {
                            return (
                                <Box 
                                    key={`${i}+${index}`}
                                    i={i} index={index} val={val}
                                />
                            )
                        })
                    }
                </div>
            })
        }

        <button
            style={{
                display: "inline-block",
                margin: "20px",
            }}
            onClick = {()=>{
                setBoxes(new Array(boxLength).fill(
                    new Array(boxLength).fill(null)
                ))
                setWinner(null)
            }}
        >
            {'Reset'}
        </button>
    </div>
  )
}

export default App1