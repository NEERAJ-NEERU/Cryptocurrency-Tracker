// Write your JS code here
import './index.css'

import CryptocurrencyItem from '../CryptocurrencyItem'

const CryptocurrenciesList = props => {
  const {cryptocurrenciesData} = props
  return (
    <div className="cryptocurrencies-list-container">
      <h1 className="main-heading">Cryptocurrency Tracker</h1>
      
      <div className="cryptocurrencies-table">
        <div className="table-header">
          <p className="coin-type-heading">Coin Type</p>
          <div className="values-container">
            <p className="usd-heading">USD</p>
            <p className="euro-heading">EURO</p>
          </div>
        </div>
        <ul className="cryptocurrencies-list">
          {cryptocurrenciesData.map(eachCryptocurrency => (
            <CryptocurrencyItem key={eachCryptocurrency.id} 
               cryptocurrencyDetails={eachCryptocurrency}
               />
          ))}
        </ul>
      </div>
    </div>
  )
}
export default CryptocurrenciesList
