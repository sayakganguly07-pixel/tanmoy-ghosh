import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/complaints";
import Common "../types/common";

mixin (
  complaints : List.List<Types.Complaint>,
  nextComplaintId : var Common.SubmissionId,
) {
  public func submitComplaint(
    name : Text,
    contact : Text,
    subject : Text,
    description : Text,
  ) : async Common.SubmissionId {
    Runtime.trap("not implemented");
  };

  public query func listComplaints() : async [Types.Complaint] {
    Runtime.trap("not implemented");
  };
};
