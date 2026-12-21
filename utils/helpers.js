// Helper functions shared by the checkout tests.

// Returns only the fields the checkout form needs.
// Keeps the mapping from JSON data to form fields in one place.
function getCheckoutCustomer(customerData) {
  return {
    firstName: customerData.firstName,
    lastName: customerData.lastName,
    postalCode: customerData.postalCode,
  };
}

module.exports = { getCheckoutCustomer };
