import { Arrow } from '@/components/ui/arrow'
import { Icon } from '@/components/ui/icon'
import { PageLink } from '@/components/ui/page-link'
import { RoomLoader } from '@/components/vr/room-loader'
import { publicUrl } from '@/lib/asset-url'
import {
  arrowLeft,
  arrowsHorizontal,
  camera,
  cameraOff,
  cameraRotate,
  download,
  eraser,
  eye,
  eyeOff,
  layoutSidebarLeftCollapse,
  link,
  maximize,
  palette,
  photo,
  refresh,
  squareHalf,
  wall,
  x,
} from '@/icons/paths'

export function VrScene() {
  return (
    <main className="vr" id="start">
      <h1 className="sr">VR: Visualise Your Space</h1>
      <canvas
        className="absolute inset-0 size-full cursor-grab touch-none outline-offset-[-6px] active:cursor-grabbing"
        id="view"
        tabIndex={0}
        aria-label="The room. Drag to look around, or use the arrow keys. Press 1 to 4 to stand in another place."
      />
      <div className="vr-spots" aria-hidden="true" />
      <div className="vr-split" hidden>
        <button
          type="button"
          role="slider"
          aria-label="Move the line between the two looks"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={50}
        >
          <Icon drawing={arrowsHorizontal} />
        </button>
        <b>Look A</b>
        <b>Look B</b>
      </div>
      <header className="vr-top">
        <PageLink className="vr-logo" href="/" aria-label="Khushnuma Enterprise, home">
          <img src={publicUrl('assets/images/khushnuma-logo.svg')} alt="" width={200} height={53} />
        </PageLink>
        <nav className="vr-rooms" aria-label="Rooms" />
        <div className="vr-tools">
          <button type="button" className="cam" data-do="camera" aria-pressed="false">
            <Icon drawing={camera} />
            <b>Use your camera</b>
          </button>{' '}
          <button type="button" data-do="compare" aria-pressed="false">
            <Icon drawing={squareHalf} />
            <span>Compare</span>
          </button>{' '}
          <button type="button" data-do="share">
            <Icon drawing={link} />
            <span>Copy link</span>
          </button>{' '}
          <button type="button" data-do="full" aria-pressed="false">
            <Icon drawing={maximize} />
            <span>Full screen</span>
          </button>{' '}
          <button type="button" data-do="hide">
            <Icon drawing={eyeOff} />
            <span>Hide interface</span>
          </button>{' '}
          <PageLink href="/" data-do="leave" aria-label="Close VR and go to the homepage">
            <Icon drawing={x} />
            <span>Close, to the homepage</span>
          </PageLink>
        </div>
        <div className="vr-tools ar-tools">
          <button type="button" data-ar="rooms">
            <Icon drawing={arrowLeft} />
            <b>Back to the rooms</b>
          </button>{' '}
          <button type="button" data-ar="turn" hidden>
            <Icon drawing={cameraRotate} />
            <span>Other camera</span>
          </button>{' '}
          <button type="button" data-ar="photo">
            <Icon drawing={photo} />
            <span>Use a photo</span>
          </button>{' '}
          <button type="button" data-ar="compare" aria-pressed="false">
            <Icon drawing={squareHalf} />
            <span>Compare</span>
          </button>{' '}
          <button type="button" data-ar="save">
            <Icon drawing={download} />
            <span>Save the picture</span>
          </button>{' '}
          <button type="button" data-ar="hide">
            <Icon drawing={eyeOff} />
            <span>Hide interface</span>
          </button>{' '}
          <button type="button" data-ar="stop">
            <Icon drawing={cameraOff} />
            <span>Camera off</span>
          </button>
        </div>
      </header>
      <section className="ar" aria-label="Materials in your own room" hidden>
        <video className="ar-video" playsInline muted aria-hidden="true" />
        <canvas
          className="ar-view"
          tabIndex={0}
          aria-label="The picture of your camera. Tap a wall, the ceiling or the floor to choose it."
        />
        <i className="ar-aim" aria-hidden="true" />
        <div className="vr-split ar-split" hidden>
          <button
            type="button"
            role="slider"
            aria-label="Move the line between the two looks"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={50}
          >
            <Icon drawing={arrowsHorizontal} />
          </button>
          <b>Before</b>
          <b>New</b>
        </div>
        <p className="ar-found" role="status" />
        <button type="button" className="vr-open ar-open" data-ar="fold" aria-controls="ar-goods" aria-expanded="true">
          <Icon drawing={palette} />
          <b>Materials</b>
        </button>{' '}
        <button
          type="button"
          className="vr-show ar-show"
          data-ar="show"
          aria-label="Show the interface"
          title="Show the interface"
        >
          <Icon drawing={eye} />
        </button>
        <div className="ar-panel" id="ar-goods">
          <div className="ar-tabs" role="tablist" aria-label="Surface">
            <button type="button" role="tab" aria-selected="true">
              <i className="patch none" />
              Wall
            </button>
            <button type="button" role="tab" aria-selected="false">
              <i className="patch none" />
              Ceiling
            </button>
            <button type="button" role="tab" aria-selected="false">
              <i className="patch none" />
              Floor
            </button>{' '}
            <button
              type="button"
              className="vr-fold ar-fold"
              data-ar="fold"
              aria-controls="ar-goods"
              aria-expanded="true"
              aria-label="Hide the materials"
              title="Hide the materials"
            >
              <Icon drawing={layoutSidebarLeftCollapse} />
            </button>
          </div>
          <div className="ar-goods" role="group" aria-label="Materials" />
          <div className="ar-ways" role="group" aria-label="Finish" />
          <div className="ar-more">
            <label className="vr-slide">
              <span>Size</span>
              <input type="range" min={60} max={180} step={5} defaultValue={100} />
            </label>
            <p className="ar-info" />
            <div className="ar-acts">
              <button type="button" data-ar="only" aria-pressed="false">
                <Icon drawing={wall} />
                <span>One wall</span>
              </button>
              <button type="button" data-ar="remove">
                <Icon drawing={eraser} />
                <span>Remove</span>
              </button>
              <button type="button" data-ar="reset">
                <Icon drawing={refresh} />
                <span>Remove all</span>
              </button>
            </div>
            <button type="button" className="button prime" data-ar="quote">
              <span>Add to my quote</span>
              <Arrow />
            </button>
          </div>
        </div>
        <div className="ar-start waits" role="alertdialog" aria-label="Camera">
          <div>
            <h2>Your camera</h2>
            <p />
            <div className="ar-choices">
              <button type="button" className="button prime" data-ar="start">
                <span>Try the camera again</span>
                <Arrow />
              </button>
              <button type="button" className="button line" data-ar="photo">
                Use a photo
              </button>
              <button type="button" className="button line" data-ar="rooms">
                Back to the rooms
              </button>
            </div>
          </div>
        </div>
        <input className="ar-file" type="file" accept="image/*" tabIndex={-1} aria-hidden="true" hidden />
      </section>
      <button type="button" className="vr-open" aria-controls="materials" aria-expanded="true">
        <Icon drawing={palette} />
        <b>Materials</b>
      </button>{' '}
      <button
        type="button"
        className="vr-show"
        data-do="show"
        aria-label="Show the interface"
        title="Show the interface"
      >
        <Icon drawing={eye} />
      </button>
      <section className="vr-panel" id="materials" aria-label="Materials of this room">
        <div className="vr-head">
          <h2>Materials</h2>
          <button
            type="button"
            className="vr-fold"
            aria-controls="materials"
            aria-expanded="true"
            aria-label="Hide the materials"
            title="Hide the materials"
          >
            <Icon drawing={layoutSidebarLeftCollapse} />
          </button>
        </div>
        <div className="vr-sides" role="group" aria-label="Which look to change" hidden>
          <button type="button" data-side="0" aria-pressed="false">
            Look A
          </button>
          <button type="button" data-side="1" aria-pressed="true">
            Look B
          </button>
        </div>
        <div className="vr-looks" role="group" aria-label="Ready-made looks" />
        <div className="vr-groups" />
        <div className="vr-foot">
          <button type="button" className="button prime" data-do="quote">
            <span>Add to my quote</span>
            <Arrow />
          </button>
          <PageLink className="button line" href="/products/#quote" hidden>
            Open my list
          </PageLink>
        </div>
      </section>
      <div className="vr-places" role="group" aria-label="Places to stand" />
      <p className="vr-hint" aria-hidden="true">
        Drag to look around. Tap a surface to change&nbsp;it.
      </p>
      <p className="vr-note" role="status" />
      <RoomLoader />
      <noscript>
        <style>.vr-load &#123; display: none &#125;</style>
      </noscript>
    </main>
  )
}
