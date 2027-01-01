import { Arrow } from '@/components/ui/arrow'
import { Bench } from '@/components/bench/bench'
import { ButtonLink } from '@/components/ui/button-link'
import { Icon } from '@/components/ui/icon'
import { NeedChips } from '@/components/contact/need-chips'
import { SectionHead } from '@/components/ui/section-head'
import { brandWhatsapp, chevronDown, plus } from '@/icons/paths'
import { getCompany } from '@/services/company'

/** The enquiry form, beside a door that opens while one writes */
export async function ContactOpen() {
  const company = await getCompany()
  return (
    <section
      className="paper tablet:pt-19 stacked:grid-cols-[1fr] low:pt-14.5 grid grid-cols-[5fr_7fr] pt-24"
      data-tone="light"
    >
      <div className="c-door slate" data-tone="dark">
        <Bench
          model="portal"
          className="portal-bench"
          way="none"
          p=".05"
          slider={false}
          dots={false}
          sway="0"
          most="16"
          first
          alt="An acoustic door in a dark wall. Behind it a warm room with oak slats"
        />
        <p className="c-door-note" aria-hidden="true">
          The door opens as you&nbsp;write.
        </p>
      </div>
      <div className="c-form">
        <SectionHead
          level={1}
          eyebrow="Contact"
          title="Tell us about your&nbsp;room."
          lead="A few words are enough. What is it for, how large is it, and what should it do&nbsp;better?"
          leadIn
        />
        <form
          className="enquiry"
          id="enquiry"
          name="enquiry"
          method="post"
          encType="multipart/form-data"
          noValidate
          data-whatsapp={company.whatsapp}
          data-mail={company.mail}
        >
          <input type="hidden" name="form-name" value="enquiry" />
          <input type="hidden" name="subject" value="Project enquiry" />
          <input type="hidden" name="email" />
          <input type="hidden" name="products" />
          <p className="trap" aria-hidden="true">
            <label>
              Leave this empty
              <input type="text" name="company-website" tabIndex={-1} autoComplete="off" />
            </label>
          </p>
          <div className="gap-x-gap phone:grid-cols-[1fr] grid grid-cols-[1fr_1fr] gap-y-8.5">
            <div>
              <label>
                Your name
                <input type="text" name="name" autoComplete="name" required aria-describedby="wrong-name" />
              </label>
              <p className="enquiry-note" id="wrong-name" role="status" />
            </div>
            <div>
              <label>
                Phone or email
                <input type="text" name="reply" autoComplete="email" required aria-describedby="wrong-reply" />
              </label>
              <p className="enquiry-note" id="wrong-reply" role="status" />
            </div>
          </div>
          <div className="chosen" id="chosen" hidden>
            <div className="chosen-head">
              <h2>
                Your quotation list <span data-count="" />
              </h2>
              <ButtonLink href="/products/" look="line" small>
                Add more
              </ButtonLink>
            </div>
            <ul id="chosen-list" data-lenis-prevent="" />
            <button
              type="button"
              className="button line small chosen-more"
              aria-controls="chosen-list"
              aria-expanded="false"
              hidden
            >
              <span />
              <Icon drawing={chevronDown} />
            </button>
          </div>
          <fieldset>
            <legend>What do you need?</legend>
            <NeedChips />
          </fieldset>
          <label>
            Your project
            <textarea
              name="about"
              rows={3}
              placeholder="For example: a cinema with two screens, about 14 by 22 m each, ceiling and wall panels"
            />
          </label>
          <div className="papers" id="papers">
            <p className="text-soft mb-3 text-[0.97rem]" id="papers-name">
              Documents <span>(optional)</span>
            </p>
            <div className="papers-box">
              <label className="papers-pick">
                <input
                  type="file"
                  name="document-1"
                  aria-labelledby="papers-name papers-do"
                  aria-describedby="papers-rule wrong-papers"
                />
                <span id="papers-do">
                  <Icon drawing={plus} />
                  Add files
                </span>
              </label>
              <p className="text-soft phone:hidden touch:hidden" aria-hidden="true">
                or drop them here
              </p>
              <p className="text-small text-soft col-span-full leading-[1.5]" id="papers-rule">
                Floor plans, drawings, photos or a list of measurements. Up to 5 files, 7&nbsp;MB in&nbsp;all.
              </p>
            </div>
            {[2, 3, 4, 5].map((n) => (
              <input key={n} type="file" name={`document-${n}`} hidden />
            ))}
            <ul className="papers-list" aria-label="Your documents" />
            <p className="enquiry-note" id="wrong-papers" role="alert" />
          </div>
          <div className="send">
            <div className="actions">
              <button className="button prime" type="submit">
                <span>Submit</span>
                <Arrow />
              </button>
              <button className="button line" type="button" data-send="whatsapp">
                <Icon drawing={brandWhatsapp} />
                <span>Send by WhatsApp</span>
              </button>
            </div>
            <p className="send-mail">
              <span>Or write to</span> <a href={`mailto:${company.mail}`}>{company.mail}</a>
            </p>
            <div className="sending" hidden>
              <progress max={100} value="0" aria-label="Sending" />
              <p role="status" />
            </div>
            <p className="enquiry-note" id="wrong-send" role="alert" />
          </div>
        </form>
        <div className="enquiry-done" id="enquiry-done" tabIndex={-1} hidden>
          <h2>
            <span data-way="direct">Your enquiry is on its way to&nbsp;us.</span>
            <span data-way="whatsapp mail">Your message is&nbsp;ready.</span>
          </h2>
          <p className="lead">
            <span data-way="direct">
              Thank you. We will answer at <span data-reply="" />.
            </span>
            <span data-way="whatsapp">
              WhatsApp has opened in a new window. Press send there, and it is on its way to&nbsp;us.
            </span>
            <span data-way="mail">
              Your mail program has opened with the message. Press send there, and it is on its way to&nbsp;us.
            </span>
          </p>
          <div className="bring" data-papers="">
            <p data-way="direct">The documents you sent</p>
            <p data-way="whatsapp">
              Your documents are not in the message yet. Add them in the chat, with the plus or the paper&nbsp;clip:
            </p>
            <p data-way="mail">Your documents are not in the message yet. Attach them in your mail&nbsp;program:</p>
            <ul className="papers-list" />
          </div>
          <pre />
          <div className="actions" data-way="direct">
            <button className="button" type="button" data-new="">
              <span>Write another enquiry</span>
            </button>
            <ButtonLink href="/projects/" look="line">
              See the projects
            </ButtonLink>
          </div>
          <div className="actions" data-way="whatsapp mail">
            <button className="button" type="button" data-again="">
              <span>Open it again</span>
            </button>
            <button className="button line" type="button" data-copy="">
              Copy the text
            </button>
            <button className="button line" type="button" data-back="">
              Change something
            </button>
          </div>
          <p className="fine" data-way="whatsapp mail">
            Nothing opened? Copy the text and send it to <a href={`mailto:${company.mail}`}>{company.mail}</a>, or call{' '}
            <a href={`tel:${company.phoneLink}`}>{company.phone}</a>.
          </p>
        </div>
      </div>
    </section>
  )
}
