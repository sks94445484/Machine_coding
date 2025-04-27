import { useClockHandDegrees } from '../customHooks/useClockHandDegrees';
import ClockHand from './ClockHand';
import './AnalogClock.css';

const numbers = Array.from({length:12},(_,i)=>i+1);

function AnalogClock() {
  const { secondsDegrees, minsDegrees, hourDegrees } = useClockHandDegrees();
  // console.log(secondsDegrees, minsDegrees, hourDegrees)
  return (
    <div className='clock'>
      <div className='clock-face'>
        {/* <ClockHand type='hour-hand' 
        degrees={hourDegrees} 
        />
        <ClockHand type='min-hand' 
        degrees={minsDegrees} 
        />
        <ClockHand type='second-hand' 
        degrees={secondsDegrees} 
        /> */}

        <div
          style={{
            height: "2px",
            width: "2px",
            backgroundColor: "black",
            borderRadius : "50%",
            position: "absolute",
            top: "50%",
            left : "50%",
            transform: "translate(-50%, -50%)",    // to move 1/2 of its height and width to stay fit in center                                                           
          }}
        >
        </div>
        {
          numbers.map((val,i) => {
            
           return  ( 
           <div
              key={i}
              style={{
                position : "absolute",
                height: "200px",
                width:"20px",
                textAlign:"center",
                left:"200px",
                transform:`translateX(-10px) rotate(${(val*30)}deg)`, // -10px = -50%
                transformOrigin:"bottom",
              }}
            >
              <span
                style={{
                  display:"inline-block", // must to apply all styles
                  transform:`rotate(-${(val*30)}deg)`, // for making number as same angle as clock
                  // transformOrigin:"center",
                }}
              >
                {val}
              </span>
              
            </div>
            )
            
          })
        }
        {
          Object.entries({hourDegrees,minsDegrees,secondsDegrees}).map(([key,val],i)=>{
            return <div
            key = {key}
            style={{
              position:"absolute",
              height:`${(key==="hourDegrees")?("30%"):
                (key==="minsDegrees")?("40%"):("45%")
              }`,
              width:"0.3rem",
              backgroundColor: `${(key==="hourDegrees")?("red"):
                (key==="minsDegrees")?("blue"):("black")
              }`,
              borderRadius:"10%",
              left:"50%",
              bottom:"50%",
              transform: `translateX(-50%) rotate(${val}deg)`,
              transformOrigin: "bottom"
            }}
          ></div>
          })
        }
          
      </div>
    </div>
  );
}

export default AnalogClock;
