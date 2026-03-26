import Map "mo:core/Map";
import Principal "mo:core/Principal";
import List "mo:core/List";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  // Define the ContactSubmission type
  type ContactSubmission = {
    id : Text;
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
  };

  module ContactSubmission {
    public func compare(cs1 : ContactSubmission, cs2 : ContactSubmission) : Order.Order {
      Text.compare(cs1.name, cs2.name);
    };
  };

  let submissions = Map.empty<Text, ContactSubmission>();

  // Store all submissions
  public shared ({ caller }) func submitContactForm(
    id : Text,
    name : Text,
    email : Text,
    phone : Text,
    message : Text,
  ) : async Text {
    let submission : ContactSubmission = {
      id;
      name;
      email;
      phone;
      message;
    };

    submissions.add(id, submission);
    "Submission successful";
  };

  func assertAdmin(caller : Principal) {
    if (caller.toText() != "jpqty-4jten-5bc3s-7ipmb-sfuew-jxpy4-iuoja-dlavw-zcjgv-q7g6b-xae") {
      Runtime.trap("Unauthorized: Admin access only");
    };
  };

  // Query all submissions (admin only)
  public query ({ caller }) func getAllSubmissions() : async [ContactSubmission] {
    assertAdmin caller;
    submissions.values().toArray().sort();
  };
};
