export default {
  async email(message, env, _ctx) {
    // Keyed by role address. The lists are managed in songwritersinseattle/sis-infra.
    const forwardList =
      (await env.FORWARD_LISTS.get<string[]>(
        message.to.toLowerCase(),
        "json",
      )) ?? [];

    if (forwardList.length > 0) {
      const promises = forwardList.map(async (email) => {
        try {
          await message.forward(email);
          console.log(`Forwarded email from ${message.from} to ${email}`);
        } catch (error) {
          console.error(
            `Failed to forward email from ${message.from} to ${email}:`,
            error,
          );
        }
      });
      await Promise.all(promises);
    } else {
      message.setReject("Unknown destination address");
    }
  },
} satisfies ExportedHandler<Env>;
