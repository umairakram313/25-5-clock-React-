import React from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';

class Clock extends React.Component
{
  constructor(props)
  {
    super(props);
    this.state={
      isSession: true,
      sessionLength: 25,
      breakLength: 5,
      seconds: 25*60,
      isRunning: false
    };
    this.timerId = null;
    this.audioRef = React.createRef();
    this.handleBreakIncrement = this.handleBreakIncrement.bind(this);
    this.handleBreakDecrement = this.handleBreakDecrement.bind(this);
    this.handleSessionIncrement = this.handleSessionIncrement.bind(this);
    this.handleSessionDecrement = this.handleSessionDecrement.bind(this);
    this.startTimer=this.startTimer.bind(this);
    this.stopTimer=this.stopTimer.bind(this);
    this.resetTimer=this.resetTimer.bind(this);
  }
  
  componentDidMount()
  {
    if(this.state.isSession)
      this.setState({seconds: this.state.sessionLength*60});
    else
      this.setState({seconds: this.state.breakLength*60});
  }
  componentWillUnmount() {
    // Clean up the timer when the component unmounts.
    this.stopTimer();
  }
  
  componentDidUpdate(prevProps, prevState) {
    // If the sessionLength or breakLength changes, reset the timer and update seconds.
    
    
    // Check if the timer reaches 00:00 and update the timer label accordingly.
    if (prevState.seconds !== this.state.seconds && this.state.seconds <= 0) {
      this.playAudio();
      if (this.state.isSession) {
        this.setState({
          seconds: this.state.breakLength * 60,
          isSession: false,
        });
      } else {
        this.setState({
          seconds: this.state.sessionLength * 60,
          isSession: true,
        });
      }
    }
  }

  playAudio() {
    this.audioRef.current.play();
  }
  
  startTimer()
  {
    if(!(this.state.isRunning))
      {
        this.timerId= setInterval(()=>{
          this.setState((prevState)=>({
            seconds: prevState.seconds-1
          }));
        }, 1000);
        this.setState({ isRunning: true });
        console.log("start time");
      }
  }
  
  stopTimer()
  {
     clearInterval(this.timerId);
     this.timerId = null; // Reset the timerId
     this.setState({ isRunning: false });
     console.log("stop time");
  }
  
  resetTimer()
  {
    this.stopTimer();
    this.setState({
      breakLength: 5,
      sessionLength: 25,
      seconds: 25 * 60,
      isRunning: false,
      isSession: true
    });
    this.audioRef.current.pause();
    this.audioRef.current.currentTime = 0;
    
  }
  
 handleBreakDecrement() {
    if (this.state.breakLength > 1 && !this.state.isRunning) {
      this.setState((prevState) => ({
        breakLength: prevState.breakLength - 1,
        // Update seconds if currently in break mode
        seconds: prevState.isSession ? prevState.seconds : (prevState.breakLength - 1) * 60,
      }));
    }
  }

  handleBreakIncrement() {
    if (this.state.breakLength < 60 && !this.state.isRunning) {
      this.setState((prevState) => ({
        breakLength: prevState.breakLength + 1,
        // Update seconds if currently in break mode
        seconds: prevState.isSession ? prevState.seconds : (prevState.breakLength + 1) * 60,
      }));
    }
  }

  handleSessionDecrement() {
    if (this.state.sessionLength > 1 && !this.state.isRunning) {
      this.setState((prevState) => ({
        sessionLength: prevState.sessionLength - 1,
        // Update seconds if currently in session mode
        seconds: prevState.isSession ? (prevState.sessionLength - 1) * 60 : prevState.seconds,
      }));
    }
  }

  handleSessionIncrement() {
    if (this.state.sessionLength < 60 && !this.state.isRunning) {
      this.setState((prevState) => ({
        sessionLength: prevState.sessionLength + 1,
        // Update seconds if currently in session mode
        seconds: prevState.isSession ? (prevState.sessionLength + 1) * 60 : prevState.seconds,
      }));
    }
  }

  
  render()
  {
    const { seconds, breakLength, sessionLength, isRunning, isSession } = this.state;

    const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
    const remainingSeconds = (seconds % 60).toString().padStart(2, '0');
    console.log(this.state.breakLength);

    return(
      <div>
        <h1 id="title">25+5 Clock</h1>
        <div class="container">
          <div class="row">
          <div class="col-4">
            <h1 id="break-label">Break Length</h1>
          </div>
          <div class="col-4"/>
          <div class="col-4">
            <h1 id="session-label">Session Length</h1>
           </div>             
           </div>
          <br/>
          <div class="row">
            <button class="col-1 btn btn-primary" id="break-increment" onClick={()=>(this.handleBreakIncrement())}>Add</button>
            <div class="col-2" id="break-length">{this.state.breakLength}</div>
            <button class="col-1 btn btn-primary" id="break-decrement" onClick={()=>(this.handleBreakDecrement())}>Dec</button>
            <div class="col-4"></div>
            <button class="col-1 btn btn-primary"  id="session-increment" onClick={()=>(this.handleSessionIncrement())}>Add</button>
            <div class="col-2" id="session-length">{this.state.sessionLength}</div>
            <button class="col-1 btn btn-primary" id="session-decrement" onClick={()=>(this.handleSessionDecrement())}>Dec</button>
          </div>
          <div class="row">
            <div class="col-4"></div>
            <h2 class="col-4" id="timer-label">{this.state.isSession? 'Session': 'Break'}</h2>
            <div class="col-4"></div>
          </div>
          <div class="row">
            <div class="col-4"></div>
            <div class="col-4" id="time-left">{minutes}:{remainingSeconds}</div>
            <div class="col-4"></div>
          </div>
          <div class="row">
            <div class="col-3"></div>
            <button class="col-2 btn btn-danger" id="start_stop" onClick={() => (this.state.isRunning ? this.stopTimer() : this.startTimer())}>Start/Stop</button>
            <div class="col-2"></div>
            <button class="col-2 btn btn-warning" id="reset" onClick={() => (this.resetTimer())}>Reset</button>
            <div class="col-3"></div>
          </div>
        </div>
        <audio id="beep" ref={this.audioRef} src="https://www.w3schools.com/html/horse.mp3">
          {/* Add audio file source here */}
        </audio>
      </div>
    );
  }
}

export default Clock;
