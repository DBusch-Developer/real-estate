import { useState } from "react";

const MortgageCalculator = () => {
  const [principal, setPrincipal] = useState(0);
  const [annualInterestRate, setAnnualInterestRate] = useState(0);
  const [loanTerm, setLoanTerm] = useState(0);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [downPayment, setDownPayment] = useState(0);

  const calculateMortgageRate = (
    principal,
    downPayment,
    annualInterestRate,
    loanTerm
  ) => {
    const monthlyInterestRate = annualInterestRate / 12 / 100;
    const numberOfPayments = loanTerm * 12;
    const monthlyPayment =
      ((principal - downPayment) * monthlyInterestRate) /
      (1 - Math.pow(1 + monthlyInterestRate, -numberOfPayments));
    return monthlyPayment;
  };

  const handleCalculate = () => {
    const monthlyPayment = calculateMortgageRate(
      principal,
      downPayment,
      annualInterestRate,
      loanTerm
    );
    setMonthlyPayment(monthlyPayment);
  };

  return (


    <div className="flex flex-col m-auto items-center">
      <h1 className="mt-5 mb-5 text-lg m-auto">Mortgage Calculator</h1>
      <div className="flex flex-row">
      <div className="flex flex-col m-auto">
        <h1 className=" m-auto">Principal Amount</h1>
        <input
        className=" max-w-96 m-5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
          min="0"
          type="number"
          placeholder="Principal Amount"
          value={principal}
          onChange={(e) => setPrincipal(e.target.value)}
        />
        </div>
        <div className="flex flex-col m-auto">
        <h1 className="mr-14  m-auto ">Down Payment</h1>
        <input
        className=" max-w-96 m-5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block  p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
          min="0"
          type="number"
          placeholder="Down Payment"
          value={downPayment}
          onChange={(e) => setDownPayment(e.target.value)}
        />
      </div>
      </div>
      <div className="flex flex-row">
      <div className="flex flex-col m-auto">
        <h1 className=" m-auto">Annual Interest Rate (%)</h1>
        <input
        className="max-w-96 m-5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block  p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
          min="0"
          type="number"
          placeholder="Annual Interest Rate (%)"
          value={annualInterestRate}
          onChange={(e) => setAnnualInterestRate(e.target.value)}
        />
        </div>
        <div className="flex flex-col m-auto">
        <h1 className="m-auto">Loan Term (years)</h1>
        <input
        className="max-w-96 m-5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block  p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
          min="0"
          type="number"
          placeholder="Loan Term (years)"
          value={loanTerm}
          onChange={(e) => setLoanTerm(e.target.value)}
        />
      </div>
      </div>
      <div className="flex flex-row m-auto">
        <button className="text-white inline-flex items-center block text-white bg-black border border-black font-medium rounded-full text-sm px-5 py-2.5 text-center mt-5" onClick={handleCalculate}>Calculate</button>
      </div>
      <div className="flex flex-row m-auto mt-10 mb-0">
        <p>Monthly Payment: ${monthlyPayment.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default MortgageCalculator;
