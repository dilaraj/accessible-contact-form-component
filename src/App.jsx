import './App.css'

export default function App() {
  return (
    <div className="contact-form-master-container">
      <span className="heading">Contact Us</span>

      <form action="">
        <label htmlFor="firstname">First Name  <span>*</span></label>
        <input type="text" name="firstname" id="firstname" required/>

        <label htmlFor="lastname">Last Name  <span>*</span></label>
        <input type="text" name="lastname" id="lastname" required/>

        <label htmlFor="email">Email Address</label>
        <input type="email" name="email" id="email"  required/>

        <div className="radio-btn-container">
          <label htmlFor="queryType">Query Type <span>*</span></label>
          <label htmlFor="general" className='radioButtons'>
            <input type="radio" name="general" id="general"/>
            <span>General Enquiry</span>
          </label>
          <label htmlFor="support" className='radioButtons'>
            <input type="radio" name="support" id="support"/>
            <span>Support Request</span>
          </label>
        </div>

        <label htmlFor="message">Message <span>*</span></label>
        <textarea name="message" id="message" cols="30" rows="10"></textarea>

        <label htmlFor="consent" className='consent-container'>
          <input type="checkbox" name="consent" id="consent" />
          <span className='consent-text'>I consent to being contacted by the team <span>*</span></span>
        </label>

        <button type="submit" className='submit-button'>Submit</button>
       
      </form>
    </div>
  )
}