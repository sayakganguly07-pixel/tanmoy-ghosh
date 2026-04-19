import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Types "../types/complaints";
import Common "../types/common";

module {
  public func submit(
    complaints : List.List<Types.Complaint>,
    nextId : Nat,
    name : Text,
    contact : Text,
    subject : Text,
    description : Text,
  ) : Common.SubmissionId {
    Runtime.trap("not implemented");
  };

  public func listAll(complaints : List.List<Types.Complaint>) : [Types.Complaint] {
    Runtime.trap("not implemented");
  };
};
