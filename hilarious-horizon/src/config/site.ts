// Everything you switch on at launch lives in this file.
// Leave a value empty and that feature stays off: no empty boxes, no dead forms.

export const site = {
  /** Shown on the About page, in the footer and in the privacy policy. AdSense reviewers look for it. */
  contactEmail: 'hello@fingriffin.com',

  newsletter: {
    /**
     * The form endpoint from your newsletter provider. For Buttondown it looks like
     * https://buttondown.com/api/emails/embed-subscribe/YOUR-USERNAME
     * The email field is posted as `email`. While empty, visitors are offered RSS instead.
     */
    action: '',
    provider: '',
  },

  adsense: {
    /** Your publisher ID, e.g. ca-pub-1234567890123456. Also generates /ads.txt. */
    client: '',
    /** Ad unit IDs. Each position stays hidden until its ID is filled in. */
    slots: {
      guideEnd: '',
      essayEnd: '',
      calculatorEnd: '',
    },
  },
};

export type AdPosition = keyof typeof site.adsense.slots;
