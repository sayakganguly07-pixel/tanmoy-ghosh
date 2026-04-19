import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/events";
import Common "../types/common";

module {
  public func submit(
    participations : List.List<Types.EventParticipation>,
    nextId : Nat,
    name : Text,
    contact : Text,
    eventName : Text,
    kind : Types.EventKind,
  ) : Common.SubmissionId {
    Runtime.trap("not implemented");
  };

  public func listAll(participations : List.List<Types.EventParticipation>) : [Types.EventParticipation] {
    Runtime.trap("not implemented");
  };

  public func listByKind(
    participations : List.List<Types.EventParticipation>,
    kind : Types.EventKind,
  ) : [Types.EventParticipation] {
    Runtime.trap("not implemented");
  };
};
