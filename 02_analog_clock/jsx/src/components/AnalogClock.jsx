import { useClockHandDegrees } from '../customHooks/useClockHandDegrees';
import ClockHand from './ClockHand';
import './AnalogClock.css';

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
      </div>
    </div>
  );
}

export default AnalogClock;
