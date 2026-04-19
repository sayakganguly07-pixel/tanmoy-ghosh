import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/events";
import Common "../types/common";

mixin (
  participations : List.List<Types.EventParticipation>,
  nextParticipationId : var Common.SubmissionId,
) {
  public func submitCulturalParticipation(
    name : Text,
    contact : Text,
    eventName : Text,
  ) : async Common.SubmissionId {
    Runtime.trap("not implemented");
  };

  public func submitSportsParticipation(
    name : Text,
    contact : Text,
    eventName : Text,
  ) : async Common.SubmissionId {
    Runtime.trap("not implemented");
  };

  public query func listCulturalParticipations() : async [Types.EventParticipation] {
    Runtime.trap("not implemented");
  };

  public query func listSportsParticipations() : async [Types.EventParticipation] {
    Runtime.trap("not implemented");
  };

  public query func listAllParticipations() : async [Types.EventParticipation] {
    Runtime.trap("not implemented");
  };
};
