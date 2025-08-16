import React, { Component } from "react";

class Profile extends Component {
  constructor(props) {
    super(props);

    // 🔹 Initial state
    this.state = {
      person: {
        fullName: "Ada Lovelace",
        bio: "First computer programmer, mathematician, visionary.",
        imgSrc: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Ada_Lovelace_portrait.jpg",
        profession: "Mathematician & Programmer"
      },
      shows: false,        // controls visibility
      mountedTime: 0       // tracks how long since mounted
    };

    this.timer = null; // store interval ID
  }

  // 🔹 Lifecycle method: runs when component is mounted
  componentDidMount() {
    // Start counting seconds
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1
      }));
    }, 1000);
  }

  // 🔹 Lifecycle method: cleanup interval when unmounted
  componentWillUnmount() {
    clearInterval(this.timer);
  }

  // 🔹 Toggle visibility
  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render(){
    const { person, shows, mountedTime } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div style={{ marginTop: "20px" }}>
            <img
              src={person.imgSrc}
              alt={person.fullName}
              style={{ width: "200px", borderRadius: "10px" }}
            />
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
            <h4>{person.profession}</h4>
          </div>
        )}

        <p>⏱ Mounted since: {mountedTime} seconds</p>
      </div>
    );
  }
}

export default Profile;
