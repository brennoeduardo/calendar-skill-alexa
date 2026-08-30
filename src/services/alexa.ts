import Alexa from "ask-sdk-core";

import { getCalendar } from "../controllers/calendar.js";
import formatDate from "./formatDate.js";

const LaunchRequestHandler = {
  canHandle(handlerInput: any) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === "LaunchRequest";
  },

  handle(handlerInput: any) {
    return handlerInput.responseBuilder
      .speak("O que deseja saber?")
      .reprompt("Você pode perguntar quais são seus compromissos.")
      .getResponse();
  },
};

const ConsultarAgendaIntentHandler = {
  canHandle(handlerInput: any) {
    return (
      Alexa.getRequestType(handlerInput.requestEnvelope) === "IntentRequest" &&
      Alexa.getIntentName(handlerInput.requestEnvelope) === "ConsultarAgendaIntent"
    );
  },

  async handle(handlerInput: any) {
    const data = Alexa.getSlotValue(
      handlerInput.requestEnvelope,
      "data"
    );

    const events = await getCalendar(data);

    if (!events || events.length === 0) {
      return handlerInput.responseBuilder
        .speak("Você não possui compromissos.")
        .getResponse();
    }

    if (data) {
      const compromissos = events.map((event) => {
        const inicio = event.start?.dateTime
          ? formatDate(event.start.dateTime)
          : "horário não informado";

        return `${event.title}, ${inicio}`;
      });

      return handlerInput.responseBuilder
        .speak(`Você possui ${events.length} compromissos. ${compromissos.join(". ")}`)
        .getResponse();
    }

    const event = events[0];

    const inicio = event.start?.dateTime
      ? formatDate(event.start.dateTime)
      : "horário não informado";

    return handlerInput.responseBuilder
      .speak(`Seu próximo compromisso é ${event.title}, ${inicio}`)
      .getResponse();
  }
};

export const skill = Alexa.SkillBuilders.custom()
  .addRequestHandlers(
    LaunchRequestHandler,
    ConsultarAgendaIntentHandler
  )
  .create();