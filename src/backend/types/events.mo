import Common "common";

module {
  public type EventKind = { #cultural; #sports };

  public type EventParticipation = {
    id : Common.SubmissionId;
    name : Text;
    contact : Text;
    eventName : Text;
    kind : EventKind;
    timestamp : Common.Timestamp;
  };
};
