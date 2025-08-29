const MortgagePayment = ({ listing }) => {
  const dollar = listing.price.replace(",", "");

  const price = parseInt(dollar);
  const downPayment = price * 0.1;
  const loanAmount = price - downPayment;
  const monthlyInterestRate = 5 / 1200;
  const numberOfPayments = 30 * 12;

  const monthlyPayment =
    (loanAmount *
      monthlyInterestRate *
      Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
    (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1) ;

  return (
    <div>
      <p>Est. {monthlyPayment.toLocaleString("en-US", {style:"currency", currency:"USD"}).slice(0, 6)}/mo</p>
    </div>
  );
};

export default MortgagePayment;
