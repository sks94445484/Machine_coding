import { useClockHandDegrees } from '../customHooks/useClockHandDegrees';
import ClockHand from './ClockHand';
import './AnalogClock.css';

const numbers = Array.from({length:12},(_,i)=>i+1);

function AnalogClock() {
  const { secondsDegrees, minsDegrees, hourDegrees } = useClockHandDegrees();
  return (
    <div className='clock'>
      <div className='clock-face'>
        <ClockHand type='hour-hand' degrees={hourDegrees} />
        <ClockHand type='min-hand' degrees={minsDegrees} />
        <ClockHand type='second-hand' degrees={secondsDegrees} />

        <div
          style={{
            height: "20px",
            width: "20px",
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
                  transform:`rotate(-${(val*30)}deg)`, // check later for number rotation
                  transformOrigin:"center",
                }}
              >
                {val}
              </span>
              
            </div>
            )
            
          })
        }
      </div>
    </div>
  );
}

export default AnalogClock;
