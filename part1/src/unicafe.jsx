import { useState } from 'react'

const Button = ({ handleClick, text }) => (
  <button onClick={handleClick}>
    {text}
  </button>
)

const StadisticLine = (props) => {
  return (
    <tr>  
      <td>{props.text}</td>
      <td>{props.value}</td>
    </tr>
  )
}

const Statistics = (props) => {
  if (props.good + props.neutral + props.bad === 0) {
    return (
      <div>
        <h1>statistics</h1>
        <p>No feedback given</p>
      </div>
    )
  }
  return (
    <div>
      <h1>statistics</h1>
      <StadisticLine text="good" value={props.good} />
      <StadisticLine text="neutral" value={props.neutral} />
      <StadisticLine text="bad" value={props.bad} />
      <StadisticLine text="all" value={props.good + props.neutral + props.bad} />
      <StadisticLine text="average" value={(props.good - props.bad) / (props.good + props.neutral + props.bad)} />
      <StadisticLine text="positive" value={props.good / (props.good + props.neutral + props.bad) * 100 + ' %'} />
    </div>
  )
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <h1>give feedback</h1>
      <Button handleClick={() => setGood(good + 1)} text='good' />
      <Button handleClick={() => setNeutral(neutral + 1)} text='neutral' />
      <Button handleClick={() => setBad(bad + 1)} text='bad' />

      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}

export default App