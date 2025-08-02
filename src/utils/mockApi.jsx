// Mock response based on the sample provided
const mockResponse = {
  answers: [
    "A grace period of thirty days is provided for premium payment after the due date to renew or continue the policy without losing continuity benefits.",
    "There is a waiting period of thirty-six (36) months of continuous coverage from the first policy inception for pre-existing diseases and their direct complications to be covered.",
    "Yes, the policy covers maternity expenses, including childbirth and lawful medical termination of pregnancy. To be eligible, the female insured person must have been continuously covered for at least 24 months. The benefit is limited to two deliveries or terminations during the policy period.",
    "The policy has a specific waiting period of two (2) years for cataract surgery.",
    "Yes, the policy indemnifies the medical expenses for the organ donor's hospitalization for the purpose of harvesting the organ, provided the organ is for an insured person and the donation complies with the Transplantation of Human Organs Act, 1994."
  ]
};

// Simulate API delay
export default async function mockRunApi(payload) {
  console.log('Sending payload to mock API:', payload);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockResponse);
    }, 1500); // Simulate network delay
  });
}