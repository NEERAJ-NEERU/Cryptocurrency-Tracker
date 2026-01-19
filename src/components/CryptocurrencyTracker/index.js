// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import CryptocurrenciesList from '../CryptocurrenciesList'

import './index.css'


const cryptocurrenciesApiUrl = 'https://apis.ccbp.in/crypto-currency-converter'
class CryptocurrencyTracker extends Component {
  state = {
    cryptocurrenciesData: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getCryptocurrencies()
  }

  getCryptocurrencies = async () => {
    const response = await fetch(cryptocurrenciesApiUrl)
    const fetchedData = await response.json()
    this.setState({
      cryptocurrenciesData: fetchedData,
      isLoading: false,
    })
  }

  render() {
    const {cryptocurrenciesData, isLoading} = this.state
    return (
      <div className="cryptocurrency-tracker-container">
        {isLoading ? (
          <div data-testid="loader" className='loader-container'>
            <Loader type="Rings" color="#ffffff" height={80} width={80} />
          </div>
        ) : (
          <CryptocurrenciesList cryptocurrenciesData={cryptocurrenciesData} />
        )}
      </div>
    )
  }
}
export default CryptocurrencyTracker
