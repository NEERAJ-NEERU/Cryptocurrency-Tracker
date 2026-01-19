// Write your JS code here
import './index.css'

const CryptocurrencyItem = props => {
  const {cryptocurrencyDetails} = props
  const {currency_name, currency_logo, usd_value, euro_value} = cryptocurrencyDetails

  return (
    <li className="cryptocurrency-item">
      <div className="logo-and-name-container">
        <img className="currency-logo" src={currency_logo} alt={currency_name} />
        <p className="currency-name">{currency_name}</p>
      </div>
      <div className="currencies-values-container">
        <p className="values">{usd_value}</p>
        <p className="values">{euro_value}</p>
      </div>
    </li>
  )
}
export default CryptocurrencyItem
